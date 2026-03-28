// Analytics service for calculating player statistics

/**
 * Calculate Damage Per Minute (DPM) for a player across matches
 * @param {Array} matches - Array of match objects
 * @param {string} puuid - Player's PUUID
 * @returns {Object} - DPM statistics
 */
export const calculateDPM = (matches, puuid) => {
    if (!matches || matches.length === 0) return null;

    const dpmData = matches.map(match => {
        const participant = match.info.participants.find(p => p.puuid === puuid);
        if (!participant) return null;

        const gameDurationMinutes = match.info.gameDuration / 60;
        const totalDamage = participant.totalDamageDealtToChampions;
        const dpm = totalDamage / gameDurationMinutes;

        return {
            matchId: match.metadata.matchId,
            champion: participant.championName,
            championId: participant.championId,
            dpm: Math.round(dpm),
            totalDamage,
            gameDuration: gameDurationMinutes,
            physicalDamage: participant.physicalDamageDealtToChampions,
            magicDamage: participant.magicDamageDealtToChampions,
            trueDamage: participant.trueDamageDealtToChampions,
            win: participant.win,
            timestamp: match.info.gameEndTimestamp,
            role: participant.teamPosition || participant.individualPosition
        };
    }).filter(Boolean);

    const avgDPM = dpmData.reduce((sum, d) => sum + d.dpm, 0) / dpmData.length;
    const maxDPM = Math.max(...dpmData.map(d => d.dpm));
    const minDPM = Math.min(...dpmData.map(d => d.dpm));

    return {
        average: Math.round(avgDPM),
        max: maxDPM,
        min: minDPM,
        data: dpmData
    };
};

/**
 * Calculate statistics by champion
 * @param {Array} matches - Array of match objects
 * @param {string} puuid - Player's PUUID
 * @returns {Array} - Champion statistics
 */
export const getChampionStats = (matches, puuid) => {
    if (!matches || matches.length === 0) return [];

    const championMap = {};

    matches.forEach(match => {
        const participant = match.info.participants.find(p => p.puuid === puuid);
        if (!participant) return;

        const champKey = participant.championName;
        if (!championMap[champKey]) {
            championMap[champKey] = {
                championName: participant.championName,
                championId: participant.championId,
                games: 0,
                wins: 0,
                losses: 0,
                kills: 0,
                deaths: 0,
                assists: 0,
                totalDamage: 0,
                cs: 0,
                visionScore: 0,
                gold: 0
            };
        }

        const champ = championMap[champKey];
        champ.games++;
        if (participant.win) champ.wins++;
        else champ.losses++;
        champ.kills += participant.kills;
        champ.deaths += participant.deaths;
        champ.assists += participant.assists;
        champ.totalDamage += participant.totalDamageDealtToChampions;
        champ.cs += (participant.totalMinionsKilled + participant.neutralMinionsKilled);
        champ.visionScore += participant.visionScore;
        champ.gold += participant.goldEarned;
    });

    return Object.values(championMap).map(champ => ({
        ...champ,
        winrate: Math.round((champ.wins / champ.games) * 100),
        kda: champ.deaths === 0
            ? 'Perfect'
            : ((champ.kills + champ.assists) / champ.deaths).toFixed(2),
        avgKills: (champ.kills / champ.games).toFixed(1),
        avgDeaths: (champ.deaths / champ.games).toFixed(1),
        avgAssists: (champ.assists / champ.games).toFixed(1),
        avgDamage: Math.round(champ.totalDamage / champ.games),
        avgCS: Math.round(champ.cs / champ.games),
        avgVision: Math.round(champ.visionScore / champ.games),
        avgGold: Math.round(champ.gold / champ.games)
    })).sort((a, b) => b.games - a.games);
};

/**
 * Calculate KDA ratio
 * @param {number} kills
 * @param {number} deaths
 * @param {number} assists
 * @returns {string} - KDA ratio
 */
export const calculateKDA = (kills, deaths, assists) => {
    if (deaths === 0) return 'Perfect';
    return ((kills + assists) / deaths).toFixed(2);
};

/**
 * Get comprehensive performance metrics for a match
 * @param {Object} match - Match object
 * @param {string} puuid - Player's PUUID
 * @returns {Object} - Performance metrics
 */
export const getPerformanceMetrics = (match, puuid) => {
    const participant = match.info.participants.find(p => p.puuid === puuid);
    if (!participant) return null;

    const gameDurationMinutes = match.info.gameDuration / 60;

    return {
        // Basic stats
        kills: participant.kills,
        deaths: participant.deaths,
        assists: participant.assists,
        kda: calculateKDA(participant.kills, participant.deaths, participant.assists),

        // Farm
        cs: participant.totalMinionsKilled + participant.neutralMinionsKilled,
        csPerMin: ((participant.totalMinionsKilled + participant.neutralMinionsKilled) / gameDurationMinutes).toFixed(1),

        // Damage
        totalDamage: participant.totalDamageDealtToChampions,
        dpm: Math.round(participant.totalDamageDealtToChampions / gameDurationMinutes),
        physicalDamage: participant.physicalDamageDealtToChampions,
        magicDamage: participant.magicDamageDealtToChampions,
        trueDamage: participant.trueDamageDealtToChampions,

        // Vision
        visionScore: participant.visionScore,
        visionPerMin: (participant.visionScore / gameDurationMinutes).toFixed(1),
        wardsPlaced: participant.wardsPlaced,
        wardsKilled: participant.wardsKilled,
        controlWardsBought: participant.detectorWardsPlaced,

        // Gold
        goldEarned: participant.goldEarned,
        goldPerMin: Math.round(participant.goldEarned / gameDurationMinutes),

        // Combat
        largestKillingSpree: participant.largestKillingSpree,
        largestMultiKill: participant.largestMultiKill,
        doubleKills: participant.doubleKills,
        tripleKills: participant.tripleKills,
        quadraKills: participant.quadraKills,
        pentaKills: participant.pentaKills,

        // Other
        champion: participant.championName,
        championId: participant.championId,
        role: participant.teamPosition || participant.individualPosition,
        win: participant.win,
        gameDuration: gameDurationMinutes,
        timestamp: match.info.gameEndTimestamp
    };
};

/**
 * Calculate CS per minute
 * @param {number} cs - Total CS
 * @param {number} gameDuration - Game duration in seconds
 * @returns {number} - CS per minute
 */
export const calculateCSPerMin = (cs, gameDuration) => {
    const minutes = gameDuration / 60;
    return (cs / minutes).toFixed(1);
};

/**
 * Get damage breakdown percentages
 * @param {Object} participant - Participant object from match
 * @returns {Object} - Damage breakdown with percentages
 */
export const getDamageBreakdown = (participant) => {
    const total = participant.totalDamageDealtToChampions;
    const physical = participant.physicalDamageDealtToChampions;
    const magic = participant.magicDamageDealtToChampions;
    const trueDmg = participant.trueDamageDealtToChampions;

    return {
        physical: {
            value: physical,
            percentage: Math.round((physical / total) * 100)
        },
        magic: {
            value: magic,
            percentage: Math.round((magic / total) * 100)
        },
        true: {
            value: trueDmg,
            percentage: Math.round((trueDmg / total) * 100)
        },
        total
    };
};

/**
 * Filter matches by date range
 * @param {Array} matches - Array of matches
 * @param {number} days - Number of days to look back
 * @returns {Array} - Filtered matches
 */
export const filterMatchesByDays = (matches, days) => {
    if (!matches || !days) return matches;

    const cutoffTime = Date.now() - (days * 24 * 60 * 60 * 1000);
    return matches.filter(match => match.info.gameEndTimestamp >= cutoffTime);
};

/**
 * Group matches by role
 * @param {Array} matches - Array of matches
 * @param {string} puuid - Player's PUUID
 * @returns {Object} - Matches grouped by role
 */
export const groupMatchesByRole = (matches, puuid) => {
    const grouped = {
        TOP: [],
        JUNGLE: [],
        MIDDLE: [],
        BOTTOM: [],
        UTILITY: [],
        UNKNOWN: []
    };

    matches.forEach(match => {
        const participant = match.info.participants.find(p => p.puuid === puuid);
        if (!participant) return;

        const role = participant.teamPosition || participant.individualPosition || 'UNKNOWN';
        if (grouped[role]) {
            grouped[role].push(match);
        } else {
            grouped.UNKNOWN.push(match);
        }
    });

    return grouped;
};
