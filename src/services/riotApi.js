import axios from 'axios';

const API_KEY = null; // Moved to .env.local

// Simple cache implementation
const cache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

// Rate limiting for development API (20 requests/second, 100 every 2 minutes)
const rateLimiter = {
    requests: [],
    maxPerSecond: 20,
    maxPerTwoMinutes: 100,

    async checkLimit() {
        const now = Date.now();
        // Clean old requests
        this.requests = this.requests.filter(time => now - time < 120000); // 2 minutes

        // Check per-second limit
        const recentRequests = this.requests.filter(time => now - time < 1000);
        if (recentRequests.length >= this.maxPerSecond) {
            const waitTime = 1000 - (now - recentRequests[0]);
            await new Promise(resolve => setTimeout(resolve, waitTime));
        }

        // Check per-two-minutes limit
        if (this.requests.length >= this.maxPerTwoMinutes) {
            const waitTime = 120000 - (now - this.requests[0]);
            await new Promise(resolve => setTimeout(resolve, waitTime));
        }

        this.requests.push(now);
    }
};

// Retry with exponential backoff
const retryWithBackoff = async (fn, maxRetries = 3) => {
    for (let i = 0; i < maxRetries; i++) {
        try {
            await rateLimiter.checkLimit();
            return await fn();
        } catch (error) {
            if (error.response?.status === 429 && i < maxRetries - 1) {
                const retryAfter = parseInt(error.response.headers['retry-after']) || Math.pow(2, i);
                console.warn(`Rate limited. Retrying in ${retryAfter} seconds...`);
                await new Promise(resolve => setTimeout(resolve, retryAfter * 1000));
                continue;
            }
            throw error;
        }
    }
};

// Cache helper functions
const getFromCache = (key) => {
    const cached = cache.get(key);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
        return cached.data;
    }
    cache.delete(key);
    return null;
};

const setCache = (key, data) => {
    cache.set(key, {
        data,
        timestamp: Date.now()
    });
};

// Helper to determine route region for Account-V1 based on platform
const getRegionalRoute = (platform) => {
    const americas = ['na1', 'br1', 'la1', 'la2'];
    const europe = ['euw1', 'eun1', 'tr1', 'ru'];
    const asia = ['kr', 'jp1'];

    if (americas.includes(platform.toLowerCase())) return 'americas';
    if (europe.includes(platform.toLowerCase())) return 'europe';
    if (asia.includes(platform.toLowerCase())) return 'asia';
    return 'americas'; // default
};

// Helper to get headers
const getHeaders = (paramKey) => {
    // Only access localStorage in browser environment
    let storageKey = null;
    if (typeof window !== 'undefined') {
        storageKey = localStorage.getItem('riot-api-key');
    }

    const finalKey = paramKey || storageKey;
    if (!finalKey) console.warn("Warning: No API Key found in storage or params");

    return {
        'X-Riot-Token': finalKey
    };
};

// Helper to fetch summoner details in batches with proper Riot ID fetching
const getSummonerDetailsBatch = async (entries, platform, apiKey) => {
    const summonerDetails = {};
    const batchSize = 2; // Very small batches to respect rate limits

    for (let i = 0; i < entries.length; i += batchSize) {
        const batch = entries.slice(i, i + batchSize);

        for (const entry of batch) {
            try {
                // Skip if no summonerId
                if (!entry.summonerId) {
                    console.warn('Entry missing summonerId:', entry);
                    continue;
                }

                await rateLimiter.checkLimit();

                // Step 1: Get PUUID from summonerId
                const summonerResponse = await axios.get(`/api/${platform}/lol/summoner/v4/summoners/${entry.summonerId}`, {
                    headers: getHeaders(apiKey)
                });

                const puuid = summonerResponse.data.puuid;

                if (!puuid) {
                    console.warn('No PUUID found for summonerId:', entry.summonerId);
                    continue;
                }

                // Small delay between API calls
                await new Promise(resolve => setTimeout(resolve, 300));
                await rateLimiter.checkLimit();

                // Step 2: Get Riot ID from PUUID
                const region = getRegionalRoute(platform);
                const accountResponse = await axios.get(`/api/${region}/riot/account/v1/accounts/by-puuid/${puuid}`, {
                    headers: getHeaders(apiKey)
                });

                summonerDetails[entry.summonerId] = {
                    gameName: accountResponse.data.gameName,
                    tagLine: accountResponse.data.tagLine,
                    riotId: `${accountResponse.data.gameName}#${accountResponse.data.tagLine}`,
                    puuid: puuid
                };

                // Delay after successful fetch
                await new Promise(resolve => setTimeout(resolve, 500));

            } catch (err) {
                console.warn(`Failed to fetch summoner details for ${entry.summonerId}:`, err.message);
                // Continue with next entry even if this one fails
            }
        }

        // Longer delay between batches
        if (i + batchSize < entries.length) {
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
    }

    return summonerDetails;
};

export const riotService = {
    // Get Account by Riot ID (GameName + TagLine)
    // Endpoint: /riot/account/v1/accounts/by-riot-id/{gameName}/{tagLine}
    getAccount: async (gameName, tagLine, platform = 'la1', apiKey = null) => {
        const region = getRegionalRoute(platform);
        // Ensure parameters are safe
        const safeName = encodeURIComponent(gameName.trim());
        const safeTag = encodeURIComponent(tagLine.replace('#', '').trim());
        const cacheKey = `account_${safeName}_${safeTag}_${platform}`;

        // Check cache first
        const cached = getFromCache(cacheKey);
        if (cached) return cached;

        return retryWithBackoff(async () => {
            const response = await axios.get(`/api/${region}/riot/account/v1/accounts/by-riot-id/${safeName}/${safeTag}`, {
                headers: getHeaders(apiKey)
            });
            setCache(cacheKey, response.data);
            return response.data;
        });
    },

    // Get Summoner by PUUID
    // Endpoint: /lol/summoner/v4/summoners/by-puuid/{encryptedPUUID}
    getSummonerByPuuid: async (puuid, platform = 'la1', apiKey = null) => {
        try {
            const response = await axios.get(`/api/${platform}/lol/summoner/v4/summoners/by-puuid/${puuid}`, {
                headers: getHeaders(apiKey)
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching summoner:", error);
            throw error;
        }
    },

    // Get League Entries (Rank) by PUUID
    // Endpoint: /lol/league/v4/entries/by-puuid/{encryptedPUUID}
    getLeagueEntries: async (puuid, platform = 'la1', apiKey = null) => {
        try {
            const response = await axios.get(`/api/${platform}/lol/league/v4/entries/by-puuid/${puuid}`, {
                headers: getHeaders(apiKey)
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching leagues:", error);
            throw error;
        }
    },

    // Get Match History IDs
    // Endpoint: /lol/match/v5/matches/by-puuid/{puuid}/ids
    // Queue 420 = Ranked Solo/Duo
    getMatches: async (puuid, platform = 'la1', count = 5, apiKey = null, queue = null) => {
        const region = getRegionalRoute(platform);
        let url = `/api/${region}/lol/match/v5/matches/by-puuid/${puuid}/ids?start=0&count=${count}`;
        if (queue) {
            url += `&queue=${queue}`;
        }

        try {
            const response = await axios.get(url, {
                headers: getHeaders(apiKey)
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching match IDs:", error);
            throw error;
        }
    },

    // Get Match Details
    // Endpoint: /lol/match/v5/matches/{matchId}
    getMatch: async (matchId, platform = 'la1', apiKey = null) => {
        const region = getRegionalRoute(platform);
        const cacheKey = `match_${matchId}_${platform}`;

        // Check cache first
        const cached = getFromCache(cacheKey);
        if (cached) return cached;

        return retryWithBackoff(async () => {
            const response = await axios.get(`/api/${region}/lol/match/v5/matches/${matchId}`, {
                headers: getHeaders(apiKey)
            });
            setCache(cacheKey, response.data);
            return response.data;
        });
    },
    // Get Apex Leagues (Challenger, GM, Master)
    // Queue: RANKED_SOLO_5x5, RANKED_FLEX_SR
    getChallengerLeague: async (platform = 'la1', queue = 'RANKED_SOLO_5x5', apiKey = null) => {
        try {
            const response = await axios.get(`/api/${platform}/lol/league/v4/challengerleagues/by-queue/${queue}`, {
                headers: getHeaders(apiKey)
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching Challenger league:", error);
            throw error;
        }
    },

    getGrandmasterLeague: async (platform = 'la1', queue = 'RANKED_SOLO_5x5', apiKey = null) => {
        try {
            const response = await axios.get(`/api/${platform}/lol/league/v4/grandmasterleagues/by-queue/${queue}`, {
                headers: getHeaders(apiKey)
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching Grandmaster league:", error);
            throw error;
        }
    },

    getMasterLeague: async (platform = 'la1', queue = 'RANKED_SOLO_5x5', apiKey = null) => {
        try {
            const response = await axios.get(`/api/${platform}/lol/league/v4/masterleagues/by-queue/${queue}`, {
                headers: getHeaders(apiKey)
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching Master league:", error);
            throw error;
        }
    },

    // Alias for Leaderboard page
    getChallengerLeaderboard: async (platform = 'la1', apiKey = null) => {
        const cacheKey = `challenger_${platform}`;
        const cached = getFromCache(cacheKey);
        if (cached) return cached;

        return retryWithBackoff(async () => {
            const response = await axios.get(`/api/${platform}/lol/league/v4/challengerleagues/by-queue/RANKED_SOLO_5x5`, {
                headers: getHeaders(apiKey)
            });

            const data = response.data;

            // Fetch Riot IDs for top players (limit to first 50 to avoid excessive API calls)
            if (data?.entries?.length > 0) {
                const topEntries = data.entries.slice(0, 50); // Only fetch names for top 50
                const summonerDetails = await getSummonerDetailsBatch(topEntries, platform, apiKey);
                data.entries = data.entries.map(entry => ({
                    ...entry,
                    riotId: summonerDetails[entry.summonerId]?.riotId || null,
                    gameName: summonerDetails[entry.summonerId]?.gameName || null,
                    tagLine: summonerDetails[entry.summonerId]?.tagLine || null
                }));
            }

            setCache(cacheKey, data);
            return data;
        });
    },

    // Helper to get summoner details in batches to avoid rate limits
    getSummonerDetailsBatch: async (entries, platform, apiKey) => {
        const details = {};
        const batchSize = 3; // Process 3 at a time to be safe with rate limits

        for (let i = 0; i < entries.length; i += batchSize) {
            const batch = entries.slice(i, i + batchSize);

            const batchPromises = batch.map(async (entry, index) => {
                return retryWithBackoff(async () => {
                    const summoner = await axios.get(`/api/${platform}/lol/summoner/v4/summoners/${entry.summonerId}`, {
                        headers: getHeaders(apiKey)
                    });

                    return {
                        summonerId: entry.summonerId,
                        details: {
                            name: summoner.data.name,
                            profileIconId: summoner.data.profileIconId,
                            summonerLevel: summoner.data.summonerLevel,
                            puuid: summoner.data.puuid
                        }
                    };
                });
            });

            try {
                const batchResults = await Promise.all(batchPromises);
                batchResults.forEach(result => {
                    if (result && result.details) {
                        details[result.summonerId] = result.details;
                    }
                });
            } catch (error) {
                console.warn(`Batch ${i / batchSize + 1} failed:`, error);
            }

            // Small delay between batches
            if (i + batchSize < entries.length) {
                await new Promise(resolve => setTimeout(resolve, 500));
            }
        }

        return details;
    },

    // Get Champion Masteries for a player
    getChampionMasteries: async (puuid, platform = 'la1', apiKey = null, count = 15) => {
        try {
            const response = await axios.get(`/api/${platform}/lol/champion-mastery/v4/champion-masteries/by-puuid/${puuid}/top?count=${count}`, {
                headers: getHeaders(apiKey)
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching champion masteries:", error);
            throw error;
        }
    },

    // Get Live Game data (Spectator V5)
    getLiveGame: async (puuid, platform = 'la1', apiKey = null) => {
        try {
            const response = await axios.get(`/api/${platform}/lol/spectator/v5/active-games/by-summoner/${puuid}`, {
                headers: getHeaders(apiKey)
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching live game:", error);
            throw error;
        }
    }
};
