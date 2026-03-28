/**
 * Fetches full account data (summoner, leagues, decay matches, apex stats) for a given PUUID.
 * Reusable for both "add account" (after getAccount) and "refresh account".
 */

import { riotService } from '../services/riotApi';

/**
 * @param {string} puuid
 * @param {string} platform
 * @param {string} apiKey
 * @returns {Promise<{ summoner: object, leagues: array, rankMatches: array, lastRankedDate: number|null, ladderRank: number|null, toNextTier: string|null }>}
 */
export async function getAccountData(puuid, platform, apiKey) {
    const sanitizedKey = (apiKey || '').trim();

    const [summoner, leagues] = await Promise.all([
        riotService.getSummonerByPuuid(puuid, platform, sanitizedKey),
        riotService.getLeagueEntries(puuid, platform, sanitizedKey)
    ]);

    let rankMatches = [];
    let lastRankedDate = null;
    const soloQ = leagues?.find(l => l.queueType === 'RANKED_SOLO_5x5');

    if (soloQ && ['DIAMOND', 'MASTER', 'GRANDMASTER', 'CHALLENGER'].includes(soloQ.tier)) {
        const fetchCount = ['MASTER', 'GRANDMASTER', 'CHALLENGER'].includes(soloQ.tier) ? 20 : 1;
        try {
            const rankedIds = await riotService.getMatches(puuid, platform, fetchCount, sanitizedKey, 420);
            if (rankedIds?.length > 0) {
                for (const id of rankedIds) {
                    try {
                        const match = await riotService.getMatch(id, platform, sanitizedKey);
                        rankMatches.push(match);
                        await new Promise(resolve => setTimeout(resolve, 250));
                    } catch (err) {
                        console.warn(`Failed to fetch match ${id}`, err);
                    }
                }
                if (rankMatches.length > 0) {
                    rankMatches.sort((a, b) => b.info.gameEndTimestamp - a.info.gameEndTimestamp);
                    lastRankedDate = rankMatches[0].info.gameEndTimestamp;
                }
            }
        } catch (decayErr) {
            console.warn('Could not fetch matches for decay', decayErr);
        }
    }

    let ladderRank = null;
    let toNextTier = null;

    if (soloQ) {
        try {
            if (soloQ.tier === 'CHALLENGER') {
                const challLeague = await riotService.getChallengerLeague(platform, 'RANKED_SOLO_5x5', sanitizedKey);
                const sorted = challLeague.entries.sort((a, b) => b.leaguePoints - a.leaguePoints);
                const rank = sorted.findIndex(x => x.summonerId === soloQ.summonerId);
                if (rank !== -1) ladderRank = rank + 1;
            } else if (soloQ.tier === 'GRANDMASTER') {
                const gmLeague = await riotService.getGrandmasterLeague(platform, 'RANKED_SOLO_5x5', sanitizedKey);
                const sorted = gmLeague.entries.sort((a, b) => b.leaguePoints - a.leaguePoints);
                const rank = sorted.findIndex(x => x.summonerId === soloQ.summonerId);
                if (rank !== -1) ladderRank = rank + 1;

                const challLeague = await riotService.getChallengerLeague(platform, 'RANKED_SOLO_5x5', sanitizedKey);
                if (challLeague.entries.length > 0) {
                    const minChallLP = Math.min(...challLeague.entries.map(e => e.leaguePoints));
                    const realCutoff = Math.max(minChallLP, 500);
                    const diff = realCutoff - soloQ.leaguePoints;
                    if (diff > 0) toNextTier = `+${diff + 1} LP for Chall`;
                }
            } else if (soloQ.tier === 'MASTER') {
                const gmLeague = await riotService.getGrandmasterLeague(platform, 'RANKED_SOLO_5x5', sanitizedKey);
                if (gmLeague.entries.length > 0) {
                    const minGMLP = Math.min(...gmLeague.entries.map(e => e.leaguePoints));
                    const realCutoff = Math.max(minGMLP, 200);
                    const diff = realCutoff - soloQ.leaguePoints;
                    if (diff > 0) toNextTier = `+${diff + 1} LP for GM`;
                }
            }
        } catch (apexErr) {
            console.warn('Could not fetch apex stats', apexErr);
        }
    }

    return {
        summoner,
        leagues: leagues || [],
        rankMatches,
        lastRankedDate,
        ladderRank,
        toNextTier
    };
}
