// Calculate advanced match statistics

export const calculateMatchStats = (participant, allParticipants, gameDuration) => {
    const gameDurationMinutes = gameDuration / 60;

    // Get team participants
    const teamParticipants = allParticipants.filter(p => p.teamId === participant.teamId);

    // 1. Kill Participation %
    const totalTeamKills = teamParticipants.reduce((sum, p) => sum + p.kills, 0);
    const killParticipation = totalTeamKills > 0
        ? Math.round(((participant.kills + participant.assists) / totalTeamKills) * 100)
        : 0;

    // 2. Damage Share %
    const totalTeamDamage = teamParticipants.reduce((sum, p) => sum + p.totalDamageDealtToChampions, 0);
    const damageShare = totalTeamDamage > 0
        ? Math.round((participant.totalDamageDealtToChampions / totalTeamDamage) * 100)
        : 0;

    // 3. Gold Share %
    const totalTeamGold = teamParticipants.reduce((sum, p) => sum + p.goldEarned, 0);
    const goldShare = totalTeamGold > 0
        ? Math.round((participant.goldEarned / totalTeamGold) * 100)
        : 0;

    // 4. Vision Score per minute
    const visionScorePerMin = (participant.visionScore / gameDurationMinutes).toFixed(1);

    // 5. Gold per minute
    const goldPerMin = Math.round(participant.goldEarned / gameDurationMinutes);

    // 6. Damage per minute
    const damagePerMin = Math.round(participant.totalDamageDealtToChampions / gameDurationMinutes);

    // 7. CS per minute
    const cs = participant.totalMinionsKilled + participant.neutralMinionsKilled;
    const csPerMin = (cs / gameDurationMinutes).toFixed(1);

    // 8. Damage Efficiency (damage per 1k gold)
    const damagePerGold = participant.goldEarned > 0
        ? ((participant.totalDamageDealtToChampions / participant.goldEarned) * 1000).toFixed(1)
        : 0;

    // 9. Multi-kills
    const multikills = [];
    if (participant.pentaKills > 0) multikills.push({ type: 'PENTA', count: participant.pentaKills, icon: '🏆', color: '#f59e0b' });
    if (participant.quadraKills > 0) multikills.push({ type: 'QUADRA', count: participant.quadraKills, icon: '💎', color: '#8b5cf6' });
    if (participant.tripleKills > 0) multikills.push({ type: 'TRIPLE', count: participant.tripleKills, icon: '⚡', color: '#3b82f6' });
    if (participant.doubleKills > 0) multikills.push({ type: 'DOUBLE', count: participant.doubleKills, icon: '🔥', color: '#10b981' });

    // 10. Achievements
    const achievements = [];
    if (participant.firstBloodKill) achievements.push({ label: 'First Blood', icon: '🩸', color: '#ef4444' });
    if (participant.firstTowerKill) achievements.push({ label: 'First Tower', icon: '🏯', color: '#f59e0b' });
    if (participant.killingSprees > 0) achievements.push({ label: `${participant.killingSprees} Sprees`, icon: '🔥', color: '#ef4444' });

    // 11. Largest killing spree
    const largestSpree = participant.largestKillingSpree || 0;

    // 12. Damage taken
    const damageTaken = participant.totalDamageTaken || 0;
    const damageTakenPerMin = Math.round(damageTaken / gameDurationMinutes);

    // 13. Self-mitigated damage
    const selfMitigated = participant.damageSelfMitigated || 0;
    const totalHeal = participant.totalHeal || 0;

    // 14. Crowd Control Score
    const ccScore = participant.timeCCingOthers || 0;

    // 15. Wards placed and destroyed
    const wardsPlaced = participant.wardsPlaced || 0;
    const wardsDestroyed = participant.wardsKilled || 0;
    const controlWardsBought = participant.visionWardsBoughtInGame || 0;

    // 16. Turret damage
    const turretDamage = participant.damageDealtToTurrets || 0;

    // 17. Objective damage (dragons, baron, etc.)
    const objectiveDamage = participant.damageDealtToObjectives || 0;

    // 18. MVP Score (custom formula)
    const kdaScore = participant.deaths === 0 ? 10 : ((participant.kills + participant.assists) / participant.deaths);
    const mvpScore = Math.round(
        (kdaScore * 20) +
        (killParticipation * 0.3) +
        (damageShare * 0.5) +
        (parseFloat(visionScorePerMin) * 10) +
        (multikills.length * 15) +
        (achievements.length * 10)
    );

    // 19. Performance Rating (0-10 scale)
    const performanceRating = Math.min(10, Math.round(mvpScore / 15));

    // 20. Economy & Resources
    const timeDead = participant.totalTimeSpentDead || 0;
    const timeDeadSeconds = timeDead % 60;
    const timeDeadMinutes = Math.floor(timeDead / 60);
    const timeDeadFormatted = `${timeDeadMinutes}m ${timeDeadSeconds}s`;

    const xpPerMin = Math.round(participant.champExperience / gameDurationMinutes);
    const goldSpent = participant.goldSpent || 0;

    return {
        // Team contribution
        killParticipation,
        damageShare,
        goldShare,

        // Efficiency
        visionScorePerMin,
        goldPerMin,
        damagePerMin,
        csPerMin,
        damagePerGold,
        xpPerMin,

        // Economy & Resources
        timeDead,
        timeDeadFormatted,
        goldSpent,

        // Combat
        multikills,
        achievements,
        largestSpree,
        damageTaken,
        damageTakenPerMin,
        selfMitigated,
        ccScore,
        totalHeal,

        // Vision
        wardsPlaced,
        wardsDestroyed,
        controlWardsBought,

        // Objectives
        turretDamage,
        objectiveDamage,

        // Overall
        mvpScore,
        performanceRating
    };
};

// Get performance color based on rating
export const getPerformanceColor = (rating) => {
    if (rating >= 9) return '#f59e0b'; // Gold
    if (rating >= 7) return '#10b981'; // Green
    if (rating >= 5) return '#3b82f6'; // Blue
    if (rating >= 3) return '#8b949e'; // Gray
    return '#ef4444'; // Red
};

// Get performance label
export const getPerformanceLabel = (rating) => {
    if (rating >= 9) return 'S+';
    if (rating >= 8) return 'S';
    if (rating >= 7) return 'A+';
    if (rating >= 6) return 'A';
    if (rating >= 5) return 'B+';
    if (rating >= 4) return 'B';
    if (rating >= 3) return 'C';
    return 'D';
};
