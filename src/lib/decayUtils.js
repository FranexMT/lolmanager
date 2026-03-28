/**
 * Decay and rank emblem utilities for League of Legends ranked tiers.
 */

export function getRankEmblem(tier) {
    if (!tier) return 'https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/images/ranked-emblem/emblem-unranked.png';
    return `https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/images/ranked-emblem/emblem-${tier.toLowerCase()}.png`;
}

/**
 * Correct decay calculation for Master+ tiers (bank system) and Diamond (28-day timer).
 * @param {string} tier - Rank tier (DIAMOND, MASTER, GRANDMASTER, CHALLENGER)
 * @param {Array} matches - Ranked match objects with info.gameEndTimestamp
 * @param {number|null} lastGameDate - Timestamp of last ranked game
 * @returns {{ label: string, fullLabel: string, color: string } | null}
 */
export function getDecayStatus(tier, matches, lastGameDate) {
    if (!['DIAMOND', 'MASTER', 'GRANDMASTER', 'CHALLENGER'].includes(tier)) return null;
    if (!lastGameDate) return { label: '?', fullLabel: 'No hay datos', color: '#7a7a8f' };

    const now = new Date();
    const lastGame = new Date(lastGameDate);
    const msSince = now - lastGame;
    const daysSince = msSince / (1000 * 60 * 60 * 24);

    if (tier === 'DIAMOND') {
        const daysRemaining = 28 - daysSince;
        const totalMinutes = Math.floor(daysRemaining * 24 * 60);
        const displayDays = Math.floor(totalMinutes / (24 * 60));
        const displayHours = Math.floor((totalMinutes % (24 * 60)) / 60);
        const displayMinutes = totalMinutes % 60;

        if (daysRemaining <= 0) return { label: 'Decaying!', fullLabel: `¡Decayendo! (${Math.floor(daysSince)}d inactivo)`, color: '#e84057' };

        return {
            label: `${displayDays}d ${displayHours}h ${displayMinutes}m`,
            fullLabel: `Decay en: ${displayDays}d ${displayHours}h ${displayMinutes}m`,
            color: daysRemaining < 7 ? '#e19255' : '#7a7a8f'
        };
    }

    // Apex Tiers (Master+)
    if (!matches || matches.length === 0) {
        return { label: '?', fullLabel: 'Presiona ↻ para actualizar', color: '#7a7a8f' };
    }

    const lastGameTime = new Date(lastGameDate).getTime();
    const fourteenDaysMs = 14 * 24 * 60 * 60 * 1000;
    const bankWindowStart = lastGameTime - fourteenDaysMs;

    let gamesInWindow = 0;
    matches.forEach(match => {
        const gameTime = match.info.gameEndTimestamp;
        if (gameTime >= bankWindowStart && gameTime <= lastGameTime) {
            gamesInWindow++;
        }
    });

    const initialBankDays = Math.min(gamesInWindow, 14);
    const daysElapsed = Math.floor(daysSince);
    const remainingBankDays = Math.max(0, initialBankDays - daysElapsed);

    // Time to next reset (9:45 PM PST)
    const pstOffset = -8 * 60;
    const localOffset = now.getTimezoneOffset();
    const pstTime = new Date(now.getTime() + (localOffset + pstOffset) * 60 * 1000);
    const todayDecayReset = new Date(pstTime);
    todayDecayReset.setHours(21, 45, 0, 0);

    let nextDecayReset = new Date(todayDecayReset);
    if (pstTime >= todayDecayReset) {
        nextDecayReset.setDate(nextDecayReset.getDate() + 1);
    }

    const nextResetUTC = new Date(nextDecayReset.getTime() - (localOffset + pstOffset) * 60 * 1000);
    const msToNextReset = nextResetUTC.getTime() - now.getTime();
    const hoursToReset = Math.floor(msToNextReset / (1000 * 60 * 60));
    const minutesToReset = Math.floor((msToNextReset % (1000 * 60 * 60)) / (1000 * 60));
    const secondsToReset = Math.floor((msToNextReset % (1000 * 60)) / 1000);

    if (remainingBankDays <= 0) {
        return {
            label: 'Decaying!',
            fullLabel: `¡Decayendo! (${daysElapsed}d inactivo, banco agotado)`,
            color: '#e84057'
        };
    }

    return {
        label: `${remainingBankDays}d • ${hoursToReset}:${String(minutesToReset).padStart(2, '0')}:${String(secondsToReset).padStart(2, '0')}`,
        fullLabel: `Banco: ${remainingBankDays} días (${daysElapsed}d inactivo) • Reset en: ${hoursToReset}h ${minutesToReset}m ${secondsToReset}s`,
        color: remainingBankDays < 3 ? '#e84057' : remainingBankDays < 7 ? '#e19255' : '#0ac8b9'
    };
}
