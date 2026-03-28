module.exports = [
"[project]/src/components/ChampionIcon.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
const ChampionIcon = ({ championId, championName, size = 48, style = {} })=>{
    // Champion icon URL from Data Dragon
    const iconUrl = championId ? `https://ddragon.leagueoflegends.com/cdn/15.24.1/img/champion/${championName}.png` : `https://ddragon.leagueoflegends.com/cdn/15.24.1/img/profileicon/29.png`; // Fallback icon
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            width: `${size}px`,
            height: `${size}px`,
            borderRadius: '8px',
            overflow: 'hidden',
            border: '2px solid #31313c',
            background: '#1c1c1f',
            position: 'relative',
            ...style
        },
        title: championName || 'Unknown Champion',
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: iconUrl,
            alt: championName || 'Champion',
            style: {
                width: '100%',
                height: '100%',
                objectFit: 'cover'
            },
            onError: (e)=>{
                // Fallback to generic icon on error
                e.target.src = 'https://ddragon.leagueoflegends.com/cdn/15.24.1/img/profileicon/29.png';
            }
        }, void 0, false, {
            fileName: "[project]/src/components/ChampionIcon.jsx",
            lineNumber: 28,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ChampionIcon.jsx",
        lineNumber: 15,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = ChampionIcon;
}),
"[project]/src/components/ItemsDisplay.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
const ItemsDisplay = ({ items = [], size = 32, variant = 'row' })=>{
    // Items array default: [0..6] (6 items + 1 trinket at index 6)
    const itemSlots = items.length > 0 ? items : [
        0,
        0,
        0,
        0,
        0,
        0,
        0
    ];
    const getItemUrl = (itemId)=>{
        if (!itemId || itemId === 0) return null;
        return `https://ddragon.leagueoflegends.com/cdn/15.24.1/img/item/${itemId}.png`;
    };
    const renderItem = (itemId, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                width: `${size}px`,
                height: `${size}px`,
                borderRadius: '3px',
                background: itemId && itemId !== 0 ? '#0d1117' : '#30363d50',
                border: '1px solid #30363d',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            },
            children: itemId && itemId !== 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: getItemUrl(itemId),
                alt: "",
                style: {
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                },
                onError: (e)=>{
                    e.target.style.display = 'none';
                }
            }, void 0, false, {
                fileName: "[project]/src/components/ItemsDisplay.jsx",
                lineNumber: 28,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)) : null
        }, index, false, {
            fileName: "[project]/src/components/ItemsDisplay.jsx",
            lineNumber: 13,
            columnNumber: 9
        }, ("TURBOPACK compile-time value", void 0));
    if (variant === 'grid') {
        // Grid mapping:
        // Row 1: Item 0, 1, 2, 6 (Trinket)
        // Row 2: Item 3, 4, 5
        const row1Indices = [
            0,
            1,
            2,
            6
        ];
        const row2Indices = [
            3,
            4,
            5
        ];
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                display: 'flex',
                flexDirection: 'column',
                gap: '2px'
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: 'flex',
                        gap: '2px'
                    },
                    children: row1Indices.map((i)=>renderItem(itemSlots[i], i))
                }, void 0, false, {
                    fileName: "[project]/src/components/ItemsDisplay.jsx",
                    lineNumber: 47,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: 'flex',
                        gap: '2px'
                    },
                    children: row2Indices.map((i)=>renderItem(itemSlots[i], i))
                }, void 0, false, {
                    fileName: "[project]/src/components/ItemsDisplay.jsx",
                    lineNumber: 50,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ItemsDisplay.jsx",
            lineNumber: 46,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0));
    }
    // Default Row Behavior
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            display: 'flex',
            gap: '2px',
            flexWrap: 'wrap'
        },
        children: itemSlots.slice(0, 7).map((itemId, index)=>renderItem(itemId, index))
    }, void 0, false, {
        fileName: "[project]/src/components/ItemsDisplay.jsx",
        lineNumber: 59,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = ItemsDisplay;
}),
"[project]/src/components/charts/chartTheme.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Chart theme configuration for recharts
// Consistent styling across all charts in the application
__turbopack_context__.s([
    "chartColors",
    ()=>chartColors,
    "chartTheme",
    ()=>chartTheme,
    "customTooltipFormatter",
    ()=>customTooltipFormatter,
    "formatNumber",
    ()=>formatNumber,
    "getColorByIndex",
    ()=>getColorByIndex,
    "getRoleColor",
    ()=>getRoleColor
]);
const chartColors = {
    primary: '#5383e8',
    success: '#0ac8b9',
    warning: '#e19255',
    danger: '#e84057',
    gold: '#c8aa6e',
    purple: '#a855f7',
    cyan: '#22d3ee',
    // Role colors
    top: '#ff6b6b',
    jungle: '#4ecdc4',
    middle: '#45b7d1',
    bottom: '#feca57',
    utility: '#a29bfe',
    // Damage types
    physical: '#ee5a6f',
    magic: '#4dabf7',
    true: '#f1f3f5',
    // Text colors
    text: '#ffffff',
    textSecondary: '#9e9eb1',
    // Background
    background: '#282830',
    backgroundDark: '#1c1c1f',
    border: '#31313c'
};
const chartTheme = {
    // Tooltip styling
    tooltip: {
        contentStyle: {
            backgroundColor: '#1c1c1f',
            border: '1px solid #31313c',
            borderRadius: '8px',
            padding: '12px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)'
        },
        labelStyle: {
            color: '#ffffff',
            fontWeight: '600',
            marginBottom: '4px'
        },
        itemStyle: {
            color: '#9e9eb1'
        }
    },
    // Grid styling
    grid: {
        stroke: '#31313c',
        strokeDasharray: '3 3',
        strokeOpacity: 0.3
    },
    // Axis styling
    axis: {
        stroke: '#31313c',
        tick: {
            fill: '#9e9eb1',
            fontSize: 11
        },
        label: {
            fill: '#ffffff',
            fontSize: 12,
            fontWeight: '600'
        }
    },
    // Legend styling
    legend: {
        iconSize: 12,
        wrapperStyle: {
            paddingTop: '20px',
            fontSize: '12px',
            color: '#9e9eb1'
        }
    }
};
const getColorByIndex = (index)=>{
    const colors = [
        chartColors.primary,
        chartColors.success,
        chartColors.warning,
        chartColors.gold,
        chartColors.purple,
        chartColors.cyan,
        chartColors.danger
    ];
    return colors[index % colors.length];
};
const getRoleColor = (role)=>{
    const roleMap = {
        'TOP': chartColors.top,
        'JUNGLE': chartColors.jungle,
        'MIDDLE': chartColors.middle,
        'BOTTOM': chartColors.bottom,
        'UTILITY': chartColors.utility
    };
    return roleMap[role] || chartColors.primary;
};
const formatNumber = (num)=>{
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
};
const customTooltipFormatter = (value, name, props)=>{
    if (typeof value === 'number') {
        return [
            formatNumber(value),
            name
        ];
    }
    return [
        value,
        name
    ];
};
}),
"[project]/src/services/matchStats.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Calculate advanced match statistics
__turbopack_context__.s([
    "calculateMatchStats",
    ()=>calculateMatchStats,
    "getPerformanceColor",
    ()=>getPerformanceColor,
    "getPerformanceLabel",
    ()=>getPerformanceLabel
]);
const calculateMatchStats = (participant, allParticipants, gameDuration)=>{
    const gameDurationMinutes = gameDuration / 60;
    // Get team participants
    const teamParticipants = allParticipants.filter((p)=>p.teamId === participant.teamId);
    // 1. Kill Participation %
    const totalTeamKills = teamParticipants.reduce((sum, p)=>sum + p.kills, 0);
    const killParticipation = totalTeamKills > 0 ? Math.round((participant.kills + participant.assists) / totalTeamKills * 100) : 0;
    // 2. Damage Share %
    const totalTeamDamage = teamParticipants.reduce((sum, p)=>sum + p.totalDamageDealtToChampions, 0);
    const damageShare = totalTeamDamage > 0 ? Math.round(participant.totalDamageDealtToChampions / totalTeamDamage * 100) : 0;
    // 3. Gold Share %
    const totalTeamGold = teamParticipants.reduce((sum, p)=>sum + p.goldEarned, 0);
    const goldShare = totalTeamGold > 0 ? Math.round(participant.goldEarned / totalTeamGold * 100) : 0;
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
    const damagePerGold = participant.goldEarned > 0 ? (participant.totalDamageDealtToChampions / participant.goldEarned * 1000).toFixed(1) : 0;
    // 9. Multi-kills
    const multikills = [];
    if (participant.pentaKills > 0) multikills.push({
        type: 'PENTA',
        count: participant.pentaKills,
        icon: '🏆',
        color: '#f59e0b'
    });
    if (participant.quadraKills > 0) multikills.push({
        type: 'QUADRA',
        count: participant.quadraKills,
        icon: '💎',
        color: '#8b5cf6'
    });
    if (participant.tripleKills > 0) multikills.push({
        type: 'TRIPLE',
        count: participant.tripleKills,
        icon: '⚡',
        color: '#3b82f6'
    });
    if (participant.doubleKills > 0) multikills.push({
        type: 'DOUBLE',
        count: participant.doubleKills,
        icon: '🔥',
        color: '#10b981'
    });
    // 10. Achievements
    const achievements = [];
    if (participant.firstBloodKill) achievements.push({
        label: 'First Blood',
        icon: '🩸',
        color: '#ef4444'
    });
    if (participant.firstTowerKill) achievements.push({
        label: 'First Tower',
        icon: '🏯',
        color: '#f59e0b'
    });
    if (participant.killingSprees > 0) achievements.push({
        label: `${participant.killingSprees} Sprees`,
        icon: '🔥',
        color: '#ef4444'
    });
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
    const kdaScore = participant.deaths === 0 ? 10 : (participant.kills + participant.assists) / participant.deaths;
    const mvpScore = Math.round(kdaScore * 20 + killParticipation * 0.3 + damageShare * 0.5 + parseFloat(visionScorePerMin) * 10 + multikills.length * 15 + achievements.length * 10);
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
const getPerformanceColor = (rating)=>{
    if (rating >= 9) return '#f59e0b'; // Gold
    if (rating >= 7) return '#10b981'; // Green
    if (rating >= 5) return '#3b82f6'; // Blue
    if (rating >= 3) return '#8b949e'; // Gray
    return '#ef4444'; // Red
};
const getPerformanceLabel = (rating)=>{
    if (rating >= 9) return 'S+';
    if (rating >= 8) return 'S';
    if (rating >= 7) return 'A+';
    if (rating >= 6) return 'A';
    if (rating >= 5) return 'B+';
    if (rating >= 4) return 'B';
    if (rating >= 3) return 'C';
    return 'D';
};
}),
"[project]/src/components/EnhancedMatchCard.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ChampionIcon$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ChampionIcon.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ItemsDisplay$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ItemsDisplay.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/charts/chartTheme.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$matchStats$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/matchStats.js [app-ssr] (ecmascript)");
;
;
;
;
;
;
// Helper functions
const getSummonerSpellImage = (spellId)=>{
    const spells = {
        1: 'SummonerBoost',
        3: 'SummonerExhaust',
        4: 'SummonerFlash',
        6: 'SummonerHaste',
        7: 'SummonerHeal',
        11: 'SummonerSmite',
        12: 'SummonerTeleport',
        13: 'SummonerMana',
        14: 'SummonerDot',
        21: 'SummonerBarrier',
        32: 'SummonerSnowball'
    };
    return spells[spellId] ? `${spells[spellId]}.png` : 'SummonerFlash.png';
};
const getRunePath = (runeId)=>{
    // Precision keystones
    if ([
        8005,
        8008,
        8021,
        8010
    ].includes(runeId)) return '7201_Precision/Keystones';
    // Domination keystones  
    if ([
        8112,
        8124,
        8128,
        9923,
        8143
    ].includes(runeId)) return '7200_Domination/Keystones';
    // Sorcery keystones
    if ([
        8214,
        8229,
        8230
    ].includes(runeId)) return '7202_Sorcery/Keystones';
    // Resolve keystones
    if ([
        8437,
        8439,
        8465
    ].includes(runeId)) return '7204_Resolve/Keystones';
    // Inspiration keystones
    if ([
        8351,
        8360,
        8369
    ].includes(runeId)) return '7203_Whimsy/Keystones';
    return null; // Return null if no match
};
const StatItem = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].memo(({ label, value, color, icon })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '3px 6px',
            borderRadius: '4px',
            marginBottom: '2px',
            transition: 'background 0.1s'
        },
        onMouseEnter: (e)=>e.currentTarget.style.background = 'rgba(255,255,255,0.05)',
        onMouseLeave: (e)=>e.currentTarget.style.background = 'transparent',
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            color: color,
                            display: 'flex',
                            opacity: 0.9,
                            width: '14px',
                            justifyContent: 'center'
                        },
                        children: icon
                    }, void 0, false, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 44,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontSize: '11px',
                            color: '#94a3b8',
                            fontWeight: '500'
                        },
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 45,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 43,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    fontSize: '11px',
                    fontWeight: '700',
                    color: '#e2e8f0',
                    fontFamily: '"Roboto Mono", monospace',
                    letterSpacing: '-0.5px'
                },
                children: value
            }, void 0, false, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 47,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
        lineNumber: 34,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)));
const PlayerRow = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].memo(({ participant, isYou, rankInfo })=>{
    const kda = participant.deaths === 0 ? 'Perfect' : ((participant.kills + participant.assists) / participant.deaths).toFixed(1);
    const totalDamage = participant.physicalDamageDealtToChampions + participant.magicDamageDealtToChampions + participant.trueDamageDealtToChampions;
    const physicalPercent = totalDamage > 0 ? participant.physicalDamageDealtToChampions / totalDamage * 100 : 0;
    const magicPercent = totalDamage > 0 ? participant.magicDamageDealtToChampions / totalDamage * 100 : 0;
    const truePercent = totalDamage > 0 ? participant.trueDamageDealtToChampions / totalDamage * 100 : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '4px 8px',
            background: isYou ? 'rgba(139, 92, 246, 0.12)' : 'rgba(22, 27, 34, 0.4)',
            // REMOVED borderLeft - using absolute strip instead
            border: '1px solid #30363d',
            borderRadius: '4px',
            marginBottom: '2px',
            transition: 'all 0.2s',
            height: '42px',
            position: 'relative',
            overflow: 'hidden' // Contain the strip
        },
        onMouseEnter: (e)=>{
            e.currentTarget.style.background = isYou ? 'rgba(139, 92, 246, 0.18)' : 'rgba(30, 41, 59, 0.4)';
        },
        onMouseLeave: (e)=>{
            e.currentTarget.style.background = isYou ? 'rgba(139, 92, 246, 0.12)' : 'rgba(22, 27, 34, 0.4)';
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: rankInfo?.isMVP ? 'shiny-strip' : '',
                style: {
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: '4px',
                    // Fallback colors for non-MVP
                    background: rankInfo?.isMVP ? undefined : isYou ? '#8b5cf6' : 'transparent',
                    borderRadius: '4px 0 0 4px',
                    zIndex: 2
                }
            }, void 0, false, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 86,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    width: '28px',
                    display: 'flex',
                    justifyContent: 'center',
                    marginRight: '4px'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: rankInfo?.isMVP ? 'shiny-badge' : '',
                    style: {
                        fontSize: '9px',
                        fontWeight: '900',
                        color: rankInfo?.isMVP ? '#ffffff' : rankInfo?.isACE ? '#8b5cf6' : rankInfo?.isLVP ? '#ef4444' : rankInfo?.rank <= 2 ? '#3b82f6' : '#64748b',
                        background: rankInfo?.isMVP ? undefined : rankInfo?.isACE ? 'rgba(139, 92, 246, 0.1)' : rankInfo?.isLVP ? 'rgba(239, 68, 68, 0.1)' : 'transparent',
                        padding: '1px 4px',
                        borderRadius: '3px',
                        minWidth: '22px',
                        textAlign: 'center',
                        border: rankInfo?.isMVP ? undefined : '1px solid transparent',
                        position: 'relative',
                        overflow: 'hidden'
                    },
                    children: rankInfo?.isMVP ? 'MVP' : rankInfo?.isACE ? 'ACE' : rankInfo?.isLVP ? 'BOT' : rankInfo?.rank
                }, void 0, false, {
                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                    lineNumber: 102,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 101,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    flex: 1,
                    minWidth: 0
                },
                children: [
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: 'relative'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ChampionIcon$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                championId: participant.championId,
                                championName: participant.championName,
                                size: 32
                            }, void 0, false, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 116,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    position: 'absolute',
                                    bottom: '-2px',
                                    right: '-2px',
                                    background: '#1e293b',
                                    fontSize: '9px',
                                    fontWeight: '800',
                                    padding: '0 3px',
                                    borderRadius: '3px',
                                    border: '1px solid #334155',
                                    color: '#e2e8f0',
                                    lineHeight: 1
                                },
                                children: participant.champLevel
                            }, void 0, false, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 117,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 115,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: `https://ddragon.leagueoflegends.com/cdn/14.1.1/img/spell/${getSummonerSpellImage(participant.summoner1Id)}`,
                                alt: "S1",
                                style: {
                                    width: '14px',
                                    height: '14px',
                                    borderRadius: '2px'
                                },
                                onError: (e)=>e.target.style.display = 'none'
                            }, void 0, false, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 129,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: `https://ddragon.leagueoflegends.com/cdn/14.1.1/img/spell/${getSummonerSpellImage(participant.summoner2Id)}`,
                                alt: "S2",
                                style: {
                                    width: '14px',
                                    height: '14px',
                                    borderRadius: '2px'
                                },
                                onError: (e)=>e.target.style.display = 'none'
                            }, void 0, false, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 135,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 128,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            minWidth: 0,
                            flex: 1
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                fontWeight: '700',
                                color: isYou ? '#a78bfa' : '#e2e8f0',
                                fontSize: '11px',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                                lineHeight: 1.2
                            },
                            children: participant.riotIdGameName || participant.summonerName
                        }, void 0, false, {
                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                            lineNumber: 144,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 143,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 114,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    textAlign: 'center',
                    width: '60px'
                },
                children: [
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            marginBottom: '0px'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontSize: '11px',
                                fontWeight: '800',
                                color: '#e2e8f0',
                                fontFamily: '"Roboto Mono", monospace',
                                letterSpacing: '-0.5px'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#10b981'
                                    },
                                    children: participant.kills
                                }, void 0, false, {
                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                    lineNumber: 157,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                "/",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#ef4444'
                                    },
                                    children: participant.deaths
                                }, void 0, false, {
                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                    lineNumber: 158,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                "/",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#3b82f6'
                                    },
                                    children: participant.assists
                                }, void 0, false, {
                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                    lineNumber: 159,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                            lineNumber: 156,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 155,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 154,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    textAlign: 'center',
                    width: '30px'
                },
                children: [
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontSize: '10px',
                            color: '#94a3b8',
                            fontWeight: '600'
                        },
                        children: participant.totalMinionsKilled + participant.neutralMinionsKilled
                    }, void 0, false, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 165,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 164,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    textAlign: 'center',
                    width: '40px'
                },
                children: [
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            color: '#f59e0b',
                            fontWeight: '700',
                            fontSize: '11px',
                            fontFamily: '"Roboto Mono", monospace',
                            letterSpacing: '-0.5px'
                        },
                        children: (participant.goldEarned / 1000).toFixed(1) + 'k'
                    }, void 0, false, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 171,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 170,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    width: '72px',
                    display: 'flex',
                    justifyContent: 'flex-end'
                },
                children: [
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ItemsDisplay$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        items: [
                            participant.item0,
                            participant.item1,
                            participant.item2,
                            participant.item3,
                            participant.item4,
                            participant.item5,
                            participant.item6
                        ],
                        size: 14,
                        variant: "grid"
                    }, void 0, false, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 177,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 176,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
        lineNumber: 63,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
});
const StatBadge = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].memo(({ label, value, color = '#8b949e', icon })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2px',
            padding: '6px 4px',
            background: `linear-gradient(180deg, ${color}08, ${color}04)`,
            border: `1px solid ${color}20`,
            borderRadius: '6px',
            width: '85px',
            height: '58px',
            transition: 'all 0.2s ease',
            flex: '0 0 auto'
        },
        onMouseEnter: (e)=>{
            e.currentTarget.style.background = `${color}15`;
            e.currentTarget.style.borderColor = `${color}40`;
            e.currentTarget.style.transform = 'translateY(-1px)';
        },
        onMouseLeave: (e)=>{
            e.currentTarget.style.background = `linear-gradient(180deg, ${color}08, ${color}04)`;
            e.currentTarget.style.borderColor = `${color}20`;
            e.currentTarget.style.transform = 'translateY(0)';
        },
        children: [
            icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    marginBottom: '1px',
                    color: color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0.9
                },
                children: icon
            }, void 0, false, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 218,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    fontSize: '13px',
                    fontWeight: '800',
                    color: '#e2e8f0',
                    lineHeight: '1',
                    letterSpacing: '-0.2px'
                },
                children: value
            }, void 0, false, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 229,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    fontSize: '8px',
                    color: '#94a3b8',
                    textTransform: 'uppercase',
                    letterSpacing: '0.4px',
                    fontWeight: '600',
                    textAlign: 'center',
                    lineHeight: '1.1',
                    width: '100%',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 238,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
        lineNumber: 191,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)));
const QUEUE_TYPES = {
    420: 'Ranked Solo',
    440: 'Ranked Flex',
    450: 'ARAM',
    400: 'Normal Draft',
    430: 'Blind Pick',
    1900: 'URF',
    1700: 'Arena'
};
const ROLE_NAMES = {
    'TOP': 'Top',
    'JUNGLE': 'Jungle',
    'MIDDLE': 'Mid',
    'BOTTOM': 'ADC',
    'UTILITY': 'Support'
};
const DAGON_VERSION = '15.24.1';
const EnhancedMatchCardContent = ({ match, puuid, participant, stats, rankMap })=>{
    const [expanded, setExpanded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const { championName, championId, kills, deaths, assists, totalMinionsKilled, neutralMinionsKilled, goldEarned, totalDamageDealtToChampions, visionScore, champLevel, win, item0, item1, item2, item3, item4, item5, item6, teamId } = participant;
    const items = [
        item0,
        item1,
        item2,
        item3,
        item4,
        item5,
        item6
    ];
    const cs = totalMinionsKilled + neutralMinionsKilled;
    const gameDuration = match.info.gameDuration;
    const durationMinutes = Math.floor(gameDuration / 60);
    const kda = deaths === 0 ? 'Perfect' : ((kills + assists) / deaths).toFixed(2);
    const getKDAColor = ()=>{
        if (kda === 'Perfect') return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].gold;
        const kdaNum = parseFloat(kda);
        if (kdaNum >= 5) return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].gold;
        if (kdaNum >= 3) return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].success;
        if (kdaNum >= 2) return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].primary;
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].danger;
    };
    const getTimeAgo = (timestamp)=>{
        const now = Date.now();
        const diff = now - timestamp;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor(diff / (1000 * 60));
        if (days > 0) return `${days}d`;
        if (hours > 0) return `${hours}h`;
        return `${minutes}m`;
    };
    const yourTeam = match.info.participants.filter((p)=>p.teamId === teamId);
    const enemyTeam = match.info.participants.filter((p)=>p.teamId !== teamId);
    const performanceColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$matchStats$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getPerformanceColor"])(stats.performanceRating);
    const performanceLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$matchStats$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getPerformanceLabel"])(stats.performanceRating);
    // Context Info
    const queueName = QUEUE_TYPES[match.info.queueId] || 'Normal';
    const roleName = ROLE_NAMES[participant.teamPosition] || (match.info.queueId === 450 ? 'ARAM' : 'Flex');
    const keystoneId = participant.perks?.styles?.[0]?.selections?.[0]?.perkId;
    const keystonePath = getRunePath(keystoneId);
    const subStyleId = participant.perks?.styles?.[1]?.style;
    const subStyleIcon = {
        8000: '7201_Precision',
        8100: '7200_Domination',
        8200: '7202_Sorcery',
        8300: '7203_Whimsy',
        8400: '7204_Resolve'
    }[subStyleId];
    const myRank = rankMap?.[puuid]?.rank;
    const isMVP = rankMap?.[puuid]?.isMVP;
    const isACE = rankMap?.[puuid]?.isACE;
    const rankInfo = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useMemo(()=>{
        if (isMVP) return {
            label: 'MVP',
            color: '#f59e0b',
            bg: 'rgba(245, 158, 11, 0.1)'
        };
        if (isACE) return {
            label: 'ACE',
            color: '#8b5cf6',
            bg: 'rgba(139, 92, 246, 0.1)'
        };
        let color = '#64748b';
        let bg = 'transparent';
        if (myRank <= 2) {
            color = '#3b82f6';
            bg = 'rgba(59, 130, 246, 0.1)';
        } else if (myRank <= 5) {
            color = '#10b981';
        }
        let suffix = 'th';
        if (myRank === 1) suffix = 'st';
        else if (myRank === 2) suffix = 'nd';
        else if (myRank === 3) suffix = 'rd';
        return {
            label: myRank,
            suffix,
            color,
            bg
        };
    }, [
        isMVP,
        isACE,
        myRank
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: isMVP ? 'shiny-card' : '',
        style: {
            display: 'flex',
            flexDirection: 'column',
            marginBottom: '8px',
            background: '#1a1c23',
            borderRadius: '8px',
            transition: 'all 0.2s ease',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'visible',
            border: '1px solid rgba(255,255,255,0.03)'
        },
        onClick: ()=>setExpanded(!expanded),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: isMVP ? 'shiny-strip' : '',
                style: {
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: '4px',
                    background: isMVP ? undefined : win ? '#5383E8' : '#E84057',
                    zIndex: 2,
                    borderRadius: '8px 0 0 8px'
                }
            }, void 0, false, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 368,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    padding: '12px 16px',
                    gap: '20px',
                    minHeight: '80px'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            minWidth: '120px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: isMVP ? undefined : rankInfo.bg,
                                    borderRadius: '6px',
                                    width: '36px',
                                    height: '36px',
                                    border: isMVP ? undefined : '1px solid rgba(255,255,255,0.05)'
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '13px',
                                        fontWeight: '900',
                                        color: rankInfo.color
                                    },
                                    children: rankInfo.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                    lineNumber: 398,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 392,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: '11px',
                                            fontWeight: '800',
                                            color: win ? '#5383E8' : '#E84057',
                                            textTransform: 'uppercase'
                                        },
                                        children: queueName
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 403,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: '10px',
                                            color: '#8b949e'
                                        },
                                        children: getTimeAgo(match.info.gameEndTimestamp)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 406,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 402,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 391,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            gap: '8px',
                            alignItems: 'center'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    position: 'relative'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ChampionIcon$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        championId: championId,
                                        championName: championName,
                                        size: 44
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 415,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            position: 'absolute',
                                            bottom: '-2px',
                                            right: '-2px',
                                            background: '#20232b',
                                            border: '1px solid #313642',
                                            width: '18px',
                                            height: '18px',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '10px',
                                            fontWeight: '800',
                                            color: '#fff'
                                        },
                                        children: champLevel
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 416,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 414,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '2px'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            gap: '2px'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: `https://ddragon.leagueoflegends.com/cdn/${DAGON_VERSION}/img/spell/${getSummonerSpellImage(participant.summoner1Id)}`,
                                                alt: "",
                                                style: {
                                                    width: '20px',
                                                    height: '20px',
                                                    borderRadius: '3px'
                                                },
                                                onError: (e)=>e.target.style.opacity = 0
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 428,
                                                columnNumber: 29
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: `https://ddragon.leagueoflegends.com/cdn/${DAGON_VERSION}/img/spell/${getSummonerSpellImage(participant.summoner2Id)}`,
                                                alt: "",
                                                style: {
                                                    width: '20px',
                                                    height: '20px',
                                                    borderRadius: '3px'
                                                },
                                                onError: (e)=>e.target.style.opacity = 0
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 430,
                                                columnNumber: 29
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 427,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            gap: '2px'
                                        },
                                        children: [
                                            keystonePath && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: `https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/${keystonePath}`,
                                                alt: "",
                                                style: {
                                                    width: '20px',
                                                    height: '20px',
                                                    borderRadius: '50%',
                                                    background: '#000'
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 434,
                                                columnNumber: 46
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            subStyleIcon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: `https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/${subStyleIcon}.png`,
                                                alt: "",
                                                style: {
                                                    width: '20px',
                                                    height: '20px',
                                                    borderRadius: '50%',
                                                    padding: '2px',
                                                    background: '#000'
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 436,
                                                columnNumber: 46
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 433,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 426,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 413,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            flex: '1',
                            minWidth: '100px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontSize: '16px',
                                    fontWeight: '800',
                                    color: '#fff',
                                    letterSpacing: '0.5px'
                                },
                                children: [
                                    kills,
                                    " / ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            color: '#E84057'
                                        },
                                        children: deaths
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 445,
                                        columnNumber: 35
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    " / ",
                                    assists
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 444,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontSize: '11px',
                                    color: '#9aa4af',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            fontWeight: '800',
                                            color: getKDAColor()
                                        },
                                        children: [
                                            kda,
                                            " KDA"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 448,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            opacity: 0.5
                                        },
                                        children: "•"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 449,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            color: win ? '#5383E8' : '#E84057',
                                            fontWeight: '700'
                                        },
                                        children: win ? 'Victoria' : 'Derrota'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 450,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 447,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 443,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            alignItems: 'center',
                            minWidth: '180px'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ItemsDisplay$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            items: items,
                            size: 28
                        }, void 0, false, {
                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                            lineNumber: 456,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 455,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            padding: '0 10px',
                            borderLeft: '1px solid rgba(255,255,255,0.05)'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontSize: '20px',
                                    fontWeight: '900',
                                    color: performanceColor,
                                    lineHeight: 1
                                },
                                children: stats.mvpScore
                            }, void 0, false, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 461,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontSize: '10px',
                                    color: '#8b949e',
                                    textTransform: 'uppercase',
                                    fontWeight: '700'
                                },
                                children: performanceLabel
                            }, void 0, false, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 462,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 460,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            width: '24px',
                            height: '24px',
                            borderRadius: '6px',
                            background: expanded ? 'rgba(255,255,255,0.05)' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#8b949e',
                            fontSize: '12px'
                        },
                        children: expanded ? '▲' : '▼'
                    }, void 0, false, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 466,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 382,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            expanded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    marginTop: '12px',
                    paddingTop: '12px',
                    borderTop: '1px solid #30363d30'
                },
                children: [
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            marginBottom: '16px'
                        },
                        children: [
                            (()=>{
                                const team = match.info.teams.find((t)=>t.teamId === participant.teamId);
                                if (!team) return null;
                                const o = team.objectives;
                                const ObjIcon = ({ count, icon, color, title })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        title: title,
                                        style: {
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '4px',
                                            cursor: 'default'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    color: color,
                                                    display: 'flex',
                                                    width: '14px',
                                                    justifyContent: 'center'
                                                },
                                                children: icon
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 488,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    fontSize: '12px',
                                                    fontWeight: '800',
                                                    color: '#e2e8f0',
                                                    fontFamily: '"Roboto Mono", monospace'
                                                },
                                                children: count
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 489,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 487,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0));
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        marginBottom: '16px'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                fontSize: '11px',
                                                fontWeight: '700',
                                                color: '#94a3b8',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.5px',
                                                textAlign: 'center',
                                                marginBottom: '8px'
                                            },
                                            children: "Estadísticas Detalladas de Equipo"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                            lineNumber: 496,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                display: 'flex',
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                                gap: '16px',
                                                padding: '6px 16px',
                                                background: 'rgba(22, 27, 34, 0.4)',
                                                borderRadius: '20px',
                                                border: '1px solid #30363d',
                                                width: 'fit-content',
                                                margin: '0 auto' // Center and fit
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ObjIcon, {
                                                    title: "Torres Destruidas",
                                                    count: o.tower?.kills || 0,
                                                    color: "#fbbf24",
                                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "currentColor",
                                                        width: "12",
                                                        height: "12",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M11 2h2v4h-2zm0 14h2v6h-2zm-3-4h8v2H8zm-4 4h16v6H4zm0-10h16v4H4zm2 2h2v2H6zm10 0h2v2h-2z"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 515,
                                                            columnNumber: 194
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 515,
                                                        columnNumber: 126
                                                    }, void 0)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                    lineNumber: 515,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ObjIcon, {
                                                    title: "Barones Nashor",
                                                    count: o.baron?.kills || 0,
                                                    color: "#c084fc",
                                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "currentColor",
                                                        width: "12",
                                                        height: "12",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 516,
                                                            columnNumber: 191
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 516,
                                                        columnNumber: 123
                                                    }, void 0)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                    lineNumber: 516,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ObjIcon, {
                                                    title: "Dragones",
                                                    count: o.dragon?.kills || 0,
                                                    color: "#f97316",
                                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "currentColor",
                                                        width: "12",
                                                        height: "12",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M12 2L2 22h20L12 2zm0 3.5L18.5 20h-13L12 5.5z"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 517,
                                                            columnNumber: 186
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 517,
                                                        columnNumber: 118
                                                    }, void 0)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                    lineNumber: 517,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ObjIcon, {
                                                    title: "Void Grubs",
                                                    count: o.horde?.kills || 0,
                                                    color: "#a855f7",
                                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "currentColor",
                                                        width: "12",
                                                        height: "12",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                            cx: "12",
                                                            cy: "12",
                                                            r: "8"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 518,
                                                            columnNumber: 187
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 518,
                                                        columnNumber: 119
                                                    }, void 0)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                    lineNumber: 518,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ObjIcon, {
                                                    title: "Heraldos de la Grieta",
                                                    count: o.riftHerald?.kills || 0,
                                                    color: "#e8b5eb",
                                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "currentColor",
                                                        width: "12",
                                                        height: "12",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M12 2L2 12l10 10 10-10L12 2zm0 16l-6-6 6-6 6 6-6 6z"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 519,
                                                            columnNumber: 203
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 519,
                                                        columnNumber: 135
                                                    }, void 0)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                    lineNumber: 519,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                            lineNumber: 508,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                    lineNumber: 494,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0));
                            })(),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                                    gap: '24px',
                                    background: '#161b22',
                                    padding: '16px',
                                    borderRadius: '8px',
                                    border: '1px solid #30363d'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    fontSize: '10px',
                                                    fontWeight: '800',
                                                    color: '#64748b',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '1px',
                                                    marginBottom: '12px',
                                                    paddingBottom: '6px',
                                                    borderBottom: '1px solid #30363d'
                                                },
                                                children: "COMBATE"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 538,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatItem, {
                                                        label: "Damage/min",
                                                        value: stats.damagePerMin,
                                                        color: "#ef4444",
                                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "12",
                                                            height: "12",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M14.5 13.5h2.13l-1.07-6C15.5 7.5 14 6 12.5 7.5L12 8l-.5-.5C10 6 8.5 7.5 8.44 7.5l-1.07 6H9.5c.55 0 1 .45 1 1s-.45 1-1 1H7c-.55 0-1-.45-1-1H3.5l1.43-8.05c.14-.82.87-1.45 1.7-1.45h10.74c.83 0 1.56.63 1.7 1.45L20.5 13.5h-2.5c-.55 0-1-.45-1-1s.45-1 1-1z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 548,
                                                                columnNumber: 115
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 548,
                                                            columnNumber: 47
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 547,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatItem, {
                                                        label: "DMG/Gold",
                                                        value: stats.damagePerGold,
                                                        color: "#f59e0b",
                                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "12",
                                                            height: "12",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.15-1.46-3.27-3.4h1.96c.1 1.05.69 1.64 1.83 1.64.93 0 1.65-.55 1.65-1.33 0-.95-.8-1.43-2.63-1.89-1.87-.46-2.96-1.5-2.96-3.25 0-1.67 1.3-2.9 3.13-3.23V5h2.67v1.9c1.71.35 2.96 1.5 3.05 3.19H14.2c-.09-1-.53-1.61-1.46-1.61-.83 0-1.42.49-1.42 1.25 0 .91.79 1.36 2.56 1.79 1.98.48 3.03 1.54 3.03 3.37 0 1.77-1.39 3.07-3.5 3.39z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 551,
                                                                columnNumber: 115
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 551,
                                                            columnNumber: 47
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 550,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatItem, {
                                                        label: "Gold Share",
                                                        value: `${stats.goldShare}%`,
                                                        color: "#f59e0b",
                                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "12",
                                                            height: "12",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M11 2v20c-5.07-.5-9-4.79-9-10s3.93-9.5 9-10zm2 0v5h5v5h5c0-5.25-3.92-9.58-9-9.92zM13 9v5h5c0-2.5-1.67-4.62-4-4.92z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 554,
                                                                columnNumber: 115
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 554,
                                                            columnNumber: 47
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 553,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatItem, {
                                                        label: "KP",
                                                        value: `${stats.killParticipation}%`,
                                                        color: "#ef4444",
                                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "12",
                                                            height: "12",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M7 11h2v2H7zm0 4h2v2H7zm4-4h2v2h-2zm0 4h2v2h-2zm4-4h2v2h-2zm0 4h2v2h-2z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 557,
                                                                columnNumber: 115
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 557,
                                                            columnNumber: 47
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 556,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 546,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 537,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    fontSize: '10px',
                                                    fontWeight: '800',
                                                    color: '#64748b',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '1px',
                                                    marginBottom: '12px',
                                                    paddingBottom: '6px',
                                                    borderBottom: '1px solid #30363d'
                                                },
                                                children: "OBJETIVOS"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 564,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            (()=>{
                                                const team = match.info.teams.find((t)=>t.teamId === participant.teamId);
                                                if (!team) return null;
                                                const o = team.objectives;
                                                const ObjIcon = ({ count, icon, color })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '2px'
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                style: {
                                                                    fontSize: '11px',
                                                                    fontWeight: '800',
                                                                    color: '#e2e8f0',
                                                                    fontFamily: '"Roboto Mono", monospace'
                                                                },
                                                                children: count
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 581,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                style: {
                                                                    color: color,
                                                                    display: 'flex',
                                                                    width: '12px',
                                                                    justifyContent: 'center'
                                                                },
                                                                children: icon
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 582,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 580,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0));
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        alignItems: 'center',
                                                        marginBottom: '8px',
                                                        padding: '4px 6px',
                                                        background: 'rgba(255, 255, 255, 0.03)',
                                                        borderRadius: '4px'
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ObjIcon, {
                                                            count: o.tower?.kills || 0,
                                                            color: "#fbbf24",
                                                            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                viewBox: "0 0 24 24",
                                                                fill: "currentColor",
                                                                width: "10",
                                                                height: "10",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    d: "M11 2h2v4h-2zm0 14h2v6h-2zm-3-4h8v2H8zm-4 4h16v6H4zm0-10h16v4H4zm2 2h2v2H6zm10 0h2v2h-2z"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                    lineNumber: 592,
                                                                    columnNumber: 172
                                                                }, void 0)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 592,
                                                                columnNumber: 104
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 592,
                                                            columnNumber: 45
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ObjIcon, {
                                                            count: o.baron?.kills || 0,
                                                            color: "#c084fc",
                                                            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                viewBox: "0 0 24 24",
                                                                fill: "currentColor",
                                                                width: "10",
                                                                height: "10",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                    lineNumber: 593,
                                                                    columnNumber: 172
                                                                }, void 0)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 593,
                                                                columnNumber: 104
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 593,
                                                            columnNumber: 45
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ObjIcon, {
                                                            count: o.dragon?.kills || 0,
                                                            color: "#f97316",
                                                            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                viewBox: "0 0 24 24",
                                                                fill: "currentColor",
                                                                width: "10",
                                                                height: "10",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    d: "M12 2L2 22h20L12 2zm0 3.5L18.5 20h-13L12 5.5z"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                    lineNumber: 594,
                                                                    columnNumber: 173
                                                                }, void 0)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 594,
                                                                columnNumber: 105
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 594,
                                                            columnNumber: 45
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ObjIcon, {
                                                            count: o.horde?.kills || 0,
                                                            color: "#a855f7",
                                                            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                viewBox: "0 0 24 24",
                                                                fill: "currentColor",
                                                                width: "10",
                                                                height: "10",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                    cx: "12",
                                                                    cy: "12",
                                                                    r: "8"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                    lineNumber: 595,
                                                                    columnNumber: 172
                                                                }, void 0)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 595,
                                                                columnNumber: 104
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 595,
                                                            columnNumber: 45
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ObjIcon, {
                                                            count: o.riftHerald?.kills || 0,
                                                            color: "#e8b5eb",
                                                            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                viewBox: "0 0 24 24",
                                                                fill: "currentColor",
                                                                width: "10",
                                                                height: "10",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    d: "M12 2L2 12l10 10 10-10L12 2zm0 16l-6-6 6-6 6 6-6 6z"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                    lineNumber: 596,
                                                                    columnNumber: 177
                                                                }, void 0)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 596,
                                                                columnNumber: 109
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 596,
                                                            columnNumber: 45
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                    lineNumber: 587,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0));
                                            })(),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatItem, {
                                                        label: "Turret Dmg",
                                                        value: (stats.turretDamage / 1000).toFixed(1) + 'k',
                                                        color: "#f59e0b",
                                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "12",
                                                            height: "12",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm6 9l-4-2H8l-2 2H5v-1l4-2h4l4 2v1h-3z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 602,
                                                                columnNumber: 115
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 602,
                                                            columnNumber: 47
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 601,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatItem, {
                                                        label: "Obj Dmg",
                                                        value: (stats.objectiveDamage / 1000).toFixed(1) + 'k',
                                                        color: "#f59e0b",
                                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "12",
                                                            height: "12",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 605,
                                                                columnNumber: 115
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 605,
                                                            columnNumber: 47
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 604,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatItem, {
                                                        label: "CS/min",
                                                        value: stats.csPerMin,
                                                        color: "#a78bfa",
                                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "12",
                                                            height: "12",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 6.98 1.28l-1.42 1.42L5 8.16V19c0 1.1.9 2 2 2h7.84L21 14.86c.39-.39.39-1.02-.01-1.41l-.42-.42z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 608,
                                                                columnNumber: 115
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 608,
                                                            columnNumber: 47
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 607,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 600,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 563,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    fontSize: '10px',
                                                    fontWeight: '800',
                                                    color: '#64748b',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '1px',
                                                    marginBottom: '12px',
                                                    paddingBottom: '6px',
                                                    borderBottom: '1px solid #30363d'
                                                },
                                                children: "VISIÓN"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 615,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatItem, {
                                                        label: "Wards Placed",
                                                        value: stats.wardsPlaced,
                                                        color: "#8b5cf6",
                                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "12",
                                                            height: "12",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-1.34-3-3-3z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 625,
                                                                columnNumber: 115
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 625,
                                                            columnNumber: 47
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 624,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatItem, {
                                                        label: "Control Wards",
                                                        value: stats.controlWardsBought,
                                                        color: "#a78bfa",
                                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "12",
                                                            height: "12",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 628,
                                                                columnNumber: 115
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 628,
                                                            columnNumber: 47
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 627,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatItem, {
                                                        label: "Wards Killed",
                                                        value: stats.wardsDestroyed,
                                                        color: "#ec4899",
                                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "12",
                                                            height: "12",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 631,
                                                                columnNumber: 115
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 631,
                                                            columnNumber: 47
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 630,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 623,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 614,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    fontSize: '10px',
                                                    fontWeight: '800',
                                                    color: '#64748b',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '1px',
                                                    marginBottom: '12px',
                                                    paddingBottom: '6px',
                                                    borderBottom: '1px solid #30363d'
                                                },
                                                children: "DISTRIBUCIÓN"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 638,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatItem, {
                                                        label: "Dmg Taken/m",
                                                        value: stats.damageTakenPerMin,
                                                        color: "#10b981",
                                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "12",
                                                            height: "12",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm0 13c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 648,
                                                                columnNumber: 115
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 648,
                                                            columnNumber: 47
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 647,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatItem, {
                                                        label: "Physical Dmg",
                                                        value: (participant.physicalDamageDealtToChampions / 1000).toFixed(1) + 'k',
                                                        color: "#f97316",
                                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "12",
                                                            height: "12",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 651,
                                                                columnNumber: 115
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 651,
                                                            columnNumber: 47
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 650,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatItem, {
                                                        label: "Magic Dmg",
                                                        value: (participant.magicDamageDealtToChampions / 1000).toFixed(1) + 'k',
                                                        color: "#3b82f6",
                                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "12",
                                                            height: "12",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M7.5 5.6L10 7 8.6 4.5 10 2 7.5 3.4 5 2l1.4 2.5L5 7z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 654,
                                                                columnNumber: 115
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 654,
                                                            columnNumber: 47
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 653,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatItem, {
                                                        label: "True Dmg",
                                                        value: (participant.trueDamageDealtToChampions / 1000).toFixed(1) + 'k',
                                                        color: "#94a3b8",
                                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "12",
                                                            height: "12",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M7 2v11h3v9l7-12h-4l4-8z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                                lineNumber: 657,
                                                                columnNumber: 115
                                                            }, void 0)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                            lineNumber: 657,
                                                            columnNumber: 47
                                                        }, void 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                        lineNumber: 656,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 646,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 637,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 527,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 478,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'grid',
                            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
                            gap: '16px',
                            marginTop: '16px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: '11px',
                                            fontWeight: '800',
                                            color: teamId === 100 ? '#3b82f6' : '#ef4444',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px',
                                            marginBottom: '8px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            borderBottom: `1px solid ${teamId === 100 ? '#1e3a8a' : '#7f1d1d'}`,
                                            paddingBottom: '4px'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: teamId === 100 ? '🔵 Equipo Azul' : '🔴 Equipo Rojo'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 675,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            win && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].win,
                                                    fontSize: '10px'
                                                },
                                                children: "(VICTORIA)"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 676,
                                                columnNumber: 41
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 667,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '2px'
                                        },
                                        children: yourTeam.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PlayerRow, {
                                                participant: p,
                                                isYou: p.puuid === puuid,
                                                rankInfo: rankMap[p.puuid]
                                            }, p.puuid, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 680,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0)))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 678,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 666,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: '11px',
                                            fontWeight: '800',
                                            color: teamId !== 100 ? '#3b82f6' : '#ef4444',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px',
                                            marginBottom: '8px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            borderBottom: `1px solid ${teamId !== 100 ? '#1e3a8a' : '#7f1d1d'}`,
                                            paddingBottom: '4px'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: teamId !== 100 ? '🔵 Equipo Azul' : '🔴 Equipo Rojo'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 695,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            !win && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].win,
                                                    fontSize: '10px'
                                                },
                                                children: "(VICTORIA)"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 696,
                                                columnNumber: 42
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 687,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '2px'
                                        },
                                        children: enemyTeam.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PlayerRow, {
                                                participant: p,
                                                isYou: false,
                                                rankInfo: rankMap[p.puuid]
                                            }, p.puuid, false, {
                                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                                lineNumber: 700,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0)))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                        lineNumber: 698,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                                lineNumber: 686,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                        lineNumber: 664,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/EnhancedMatchCard.jsx",
                lineNumber: 477,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
        lineNumber: 351,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
const EnhancedMatchCard = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].memo(({ match, puuid })=>{
    if (!match || !match.info) return null;
    const participant = match.info.participants.find((p)=>p.puuid === puuid);
    if (!participant) return null;
    const stats = match.enrichedStats || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$matchStats$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["calculateMatchStats"])(participant, match.info.participants, match.info.gameDuration);
    const rankMap = match.rankMap;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(EnhancedMatchCardContent, {
        match: match,
        puuid: puuid,
        participant: participant,
        stats: stats,
        rankMap: rankMap
    }, void 0, false, {
        fileName: "[project]/src/components/EnhancedMatchCard.jsx",
        lineNumber: 720,
        columnNumber: 12
    }, ("TURBOPACK compile-time value", void 0));
});
const __TURBOPACK__default__export__ = EnhancedMatchCard;
}),
"[project]/src/components/LoadingSpinner.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
const LoadingSpinner = ({ size = 'medium', variant = 'ring', color = '#5383e8', text = null })=>{
    const sizes = {
        small: 20,
        medium: 40,
        large: 60
    };
    const spinnerSize = sizes[size] || sizes.medium;
    const renderSpinner = ()=>{
        if (variant === 'ring') {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    width: `${spinnerSize}px`,
                    height: `${spinnerSize}px`,
                    border: `${spinnerSize / 10}px solid rgba(255, 255, 255, 0.1)`,
                    borderTop: `${spinnerSize / 10}px solid ${color}`,
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                }
            }, void 0, false, {
                fileName: "[project]/src/components/LoadingSpinner.jsx",
                lineNumber: 20,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0));
        }
        if (variant === 'dots') {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: 'flex',
                    gap: `${spinnerSize / 6}px`,
                    alignItems: 'center'
                },
                children: [
                    0,
                    1,
                    2
                ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            width: `${spinnerSize / 4}px`,
                            height: `${spinnerSize / 4}px`,
                            borderRadius: '50%',
                            background: color,
                            animation: `pulse 1.4s infinite ease-in-out`,
                            animationDelay: `${i * 0.16}s`
                        }
                    }, i, false, {
                        fileName: "[project]/src/components/LoadingSpinner.jsx",
                        lineNumber: 41,
                        columnNumber: 25
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/src/components/LoadingSpinner.jsx",
                lineNumber: 35,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0));
        }
        if (variant === 'pulse') {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    width: `${spinnerSize}px`,
                    height: `${spinnerSize}px`,
                    borderRadius: '50%',
                    background: color,
                    animation: 'pulse 1.5s infinite ease-in-out'
                }
            }, void 0, false, {
                fileName: "[project]/src/components/LoadingSpinner.jsx",
                lineNumber: 59,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0));
        }
        return null;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px'
        },
        children: [
            renderSpinner(),
            text && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    color: '#9e9eb1',
                    fontSize: '14px',
                    fontWeight: '500'
                },
                children: text
            }, void 0, false, {
                fileName: "[project]/src/components/LoadingSpinner.jsx",
                lineNumber: 84,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/LoadingSpinner.jsx",
        lineNumber: 75,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
// Add keyframes to document if not exists
if (typeof document !== 'undefined') {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    if (!document.querySelector('style[data-spinner-keyframes]')) {
        style.setAttribute('data-spinner-keyframes', '');
        document.head.appendChild(style);
    }
}
const __TURBOPACK__default__export__ = LoadingSpinner;
}),
"[project]/src/components/MatchHistory.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$riotApi$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/riotApi.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$EnhancedMatchCard$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/EnhancedMatchCard.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LoadingSpinner$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/LoadingSpinner.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/fa/index.mjs [app-ssr] (ecmascript)");
;
;
;
;
;
;
const MatchHistory = ({ puuid, platform, apiKey, onClose })=>{
    const [matches, setMatches] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchMatches = async ()=>{
            setLoading(true);
            try {
                const matchIds = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$riotApi$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["riotService"].getMatches(puuid, platform, 10, apiKey);
                // Sequential loading with delays to avoid rate limiting
                const results = [];
                for(let i = 0; i < matchIds.length; i++){
                    try {
                        const match = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$riotApi$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["riotService"].getMatch(matchIds[i], platform, apiKey);
                        results.push(match);
                        // Update UI progressively
                        setMatches([
                            ...results
                        ]);
                        // Small delay between requests
                        if (i < matchIds.length - 1) {
                            await new Promise((resolve)=>setTimeout(resolve, 200));
                        }
                    } catch (error) {
                        console.error(`Error loading match ${matchIds[i]}:`, error);
                        continue;
                    }
                }
                setMatches(results);
            } catch (error) {
                console.error("Error loading history:", error);
            } finally{
                setLoading(false);
            }
        };
        if (puuid) fetchMatches();
    }, [
        puuid,
        platform,
        apiKey
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            paddingBottom: '20px'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '32px',
                    paddingBottom: '20px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            alignItems: 'center',
                            gap: '16px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '12px',
                                    background: 'rgba(139, 92, 246, 0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    border: '1px solid rgba(139, 92, 246, 0.2)',
                                    boxShadow: '0 0 15px rgba(139, 92, 246, 0.1)'
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaHistory"], {
                                    style: {
                                        fontSize: '22px',
                                        color: '#a78bfa'
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MatchHistory.jsx",
                                    lineNumber: 72,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/MatchHistory.jsx",
                                lineNumber: 61,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        style: {
                                            fontSize: '20px',
                                            fontWeight: '800',
                                            color: '#fff',
                                            marginBottom: '4px',
                                            letterSpacing: '-0.5px'
                                        },
                                        children: "Historial de Partidas"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MatchHistory.jsx",
                                        lineNumber: 75,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            fontSize: '11px',
                                            color: '#6e7681',
                                            margin: 0,
                                            fontWeight: '600',
                                            textTransform: 'uppercase',
                                            letterSpacing: '1px',
                                            opacity: 0.8
                                        },
                                        children: "Últimas 10 sesiones"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MatchHistory.jsx",
                                        lineNumber: 84,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/MatchHistory.jsx",
                                lineNumber: 74,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/MatchHistory.jsx",
                        lineNumber: 60,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onClose,
                        style: {
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '12px 24px',
                            background: 'rgba(255, 255, 255, 0.03)',
                            backdropFilter: 'blur(10px)',
                            color: '#fff',
                            border: '1px solid rgba(139, 92, 246, 0.3)',
                            borderRadius: '12px',
                            fontSize: '13px',
                            fontWeight: '700',
                            cursor: 'pointer',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                        },
                        onMouseEnter: (e)=>{
                            e.currentTarget.style.background = 'rgba(139, 92, 246, 0.1)';
                            e.currentTarget.style.borderColor = '#8b5cf6';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 15px rgba(139, 92, 246, 0.2)';
                        },
                        onMouseLeave: (e)=>{
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                            e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.3)';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaArrowLeft"], {
                                style: {
                                    fontSize: '13px',
                                    color: '#a78bfa'
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/MatchHistory.jsx",
                                lineNumber: 128,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Volver"
                            }, void 0, false, {
                                fileName: "[project]/src/components/MatchHistory.jsx",
                                lineNumber: 129,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/MatchHistory.jsx",
                        lineNumber: 97,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/MatchHistory.jsx",
                lineNumber: 52,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    padding: '60px 20px',
                    textAlign: 'center'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LoadingSpinner$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    size: "large",
                    text: "Cargando partidas..."
                }, void 0, false, {
                    fileName: "[project]/src/components/MatchHistory.jsx",
                    lineNumber: 139,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/MatchHistory.jsx",
                lineNumber: 135,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)) : matches.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px'
                },
                children: matches.map((match)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$EnhancedMatchCard$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        match: match,
                        puuid: puuid
                    }, match.metadata.matchId, false, {
                        fileName: "[project]/src/components/MatchHistory.jsx",
                        lineNumber: 148,
                        columnNumber: 25
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/src/components/MatchHistory.jsx",
                lineNumber: 142,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "panel",
                style: {
                    padding: '60px 20px',
                    textAlign: 'center'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontSize: '48px',
                            marginBottom: '16px',
                            opacity: 0.3
                        },
                        children: "🎮"
                    }, void 0, false, {
                        fileName: "[project]/src/components/MatchHistory.jsx",
                        lineNumber: 160,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            color: '#8b949e',
                            fontSize: '16px',
                            marginBottom: '8px'
                        },
                        children: "No se encontraron partidas recientes"
                    }, void 0, false, {
                        fileName: "[project]/src/components/MatchHistory.jsx",
                        lineNumber: 161,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            color: '#6e7681',
                            fontSize: '14px'
                        },
                        children: "Juega algunas partidas y vuelve a intentarlo"
                    }, void 0, false, {
                        fileName: "[project]/src/components/MatchHistory.jsx",
                        lineNumber: 164,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/MatchHistory.jsx",
                lineNumber: 156,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/MatchHistory.jsx",
        lineNumber: 50,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = MatchHistory;
}),
"[project]/src/lib/decayUtils.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Decay and rank emblem utilities for League of Legends ranked tiers.
 */ __turbopack_context__.s([
    "getDecayStatus",
    ()=>getDecayStatus,
    "getRankEmblem",
    ()=>getRankEmblem
]);
function getRankEmblem(tier) {
    if (!tier) return 'https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/images/ranked-emblem/emblem-unranked.png';
    return `https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/images/ranked-emblem/emblem-${tier.toLowerCase()}.png`;
}
function getDecayStatus(tier, matches, lastGameDate) {
    if (![
        'DIAMOND',
        'MASTER',
        'GRANDMASTER',
        'CHALLENGER'
    ].includes(tier)) return null;
    if (!lastGameDate) return {
        label: '?',
        fullLabel: 'No hay datos',
        color: '#7a7a8f'
    };
    const now = new Date();
    const lastGame = new Date(lastGameDate);
    const msSince = now - lastGame;
    const daysSince = msSince / (1000 * 60 * 60 * 24);
    if (tier === 'DIAMOND') {
        const daysRemaining = 28 - daysSince;
        const totalMinutes = Math.floor(daysRemaining * 24 * 60);
        const displayDays = Math.floor(totalMinutes / (24 * 60));
        const displayHours = Math.floor(totalMinutes % (24 * 60) / 60);
        const displayMinutes = totalMinutes % 60;
        if (daysRemaining <= 0) return {
            label: 'Decaying!',
            fullLabel: `¡Decayendo! (${Math.floor(daysSince)}d inactivo)`,
            color: '#e84057'
        };
        return {
            label: `${displayDays}d ${displayHours}h ${displayMinutes}m`,
            fullLabel: `Decay en: ${displayDays}d ${displayHours}h ${displayMinutes}m`,
            color: daysRemaining < 7 ? '#e19255' : '#7a7a8f'
        };
    }
    // Apex Tiers (Master+)
    if (!matches || matches.length === 0) {
        return {
            label: '?',
            fullLabel: 'Presiona ↻ para actualizar',
            color: '#7a7a8f'
        };
    }
    const lastGameTime = new Date(lastGameDate).getTime();
    const fourteenDaysMs = 14 * 24 * 60 * 60 * 1000;
    const bankWindowStart = lastGameTime - fourteenDaysMs;
    let gamesInWindow = 0;
    matches.forEach((match)=>{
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
    const minutesToReset = Math.floor(msToNextReset % (1000 * 60 * 60) / (1000 * 60));
    const secondsToReset = Math.floor(msToNextReset % (1000 * 60) / 1000);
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
}),
"[project]/src/components/AccountCard.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AccountCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/fa/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$decayUtils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/decayUtils.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const DDragon_VERSION = '15.24.1';
function AccountCard({ summoner, leagues = [], lastRankedDate, rankMatches = [], ladderRank, toNextTier, onDelete, onRefresh, isRefreshing = false }) {
    const soloQ = leagues.find((l)=>l.queueType === 'RANKED_SOLO_5x5');
    const iconUrl = `https://ddragon.leagueoflegends.com/cdn/${DDragon_VERSION}/img/profileicon/${summoner.profileIconId}.png`;
    const emblemUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$decayUtils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getRankEmblem"])(soloQ?.tier);
    const [liveDecayStatus, setLiveDecayStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!soloQ) return;
        const updateDecayStatus = ()=>{
            const status = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$decayUtils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDecayStatus"])(soloQ.tier, rankMatches, lastRankedDate);
            setLiveDecayStatus(status);
        };
        updateDecayStatus();
        const interval = setInterval(updateDecayStatus, 1000);
        return ()=>clearInterval(interval);
    }, [
        soloQ,
        rankMatches,
        lastRankedDate
    ]);
    const winRate = soloQ ? Math.round(soloQ.wins / (soloQ.wins + soloQ.losses) * 100) : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "account-card-container",
        role: "article",
        "aria-label": `Cuenta de ${summoner.name} #${summoner.tagLine}`,
        children: [
            soloQ && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: emblemUrl,
                alt: "",
                className: "account-card-emblem-bg",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/AccountCard.jsx",
                lineNumber: 46,
                columnNumber: 17
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "account-header",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "profile-section",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "profile-icon-wrapper",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: iconUrl,
                                        alt: `Icono de perfil de ${summoner.name}`,
                                        className: "profile-icon-img"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/AccountCard.jsx",
                                        lineNumber: 57,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "level-badge",
                                        children: summoner.summonerLevel
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/AccountCard.jsx",
                                        lineNumber: 62,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/AccountCard.jsx",
                                lineNumber: 56,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "account-name-text",
                                        children: summoner.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/AccountCard.jsx",
                                        lineNumber: 67,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "account-tag-text",
                                        children: [
                                            "#",
                                            summoner.tagLine
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/AccountCard.jsx",
                                        lineNumber: 70,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/AccountCard.jsx",
                                lineNumber: 66,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/AccountCard.jsx",
                        lineNumber: 55,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "action-buttons",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onRefresh,
                                disabled: isRefreshing,
                                className: "icon-btn",
                                "aria-label": `Actualizar datos de ${summoner.name}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaSyncAlt"], {
                                    size: 14,
                                    className: isRefreshing ? 'animate-spin' : ''
                                }, void 0, false, {
                                    fileName: "[project]/src/components/AccountCard.jsx",
                                    lineNumber: 81,
                                    columnNumber: 25
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/AccountCard.jsx",
                                lineNumber: 75,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onDelete,
                                disabled: isRefreshing,
                                className: "icon-btn delete",
                                "aria-label": `Eliminar cuenta de ${summoner.name}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaTrash"], {
                                    size: 14
                                }, void 0, false, {
                                    fileName: "[project]/src/components/AccountCard.jsx",
                                    lineNumber: 89,
                                    columnNumber: 25
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/AccountCard.jsx",
                                lineNumber: 83,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/AccountCard.jsx",
                        lineNumber: 74,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/AccountCard.jsx",
                lineNumber: 54,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "account-card-body",
                children: soloQ ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "account-card-rank-block",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "account-card-rank-row",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "account-card-rank-left",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "account-card-emblem-wrap",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: emblemUrl,
                                                alt: soloQ.tier,
                                                className: "account-card-emblem-img"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/AccountCard.jsx",
                                                lineNumber: 100,
                                                columnNumber: 37
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/AccountCard.jsx",
                                            lineNumber: 99,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "account-card-tier-text",
                                                    children: [
                                                        soloQ.tier,
                                                        " ",
                                                        soloQ.rank
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/AccountCard.jsx",
                                                    lineNumber: 103,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "account-card-queue-label",
                                                    children: "Solo Queue"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/AccountCard.jsx",
                                                    lineNumber: 106,
                                                    columnNumber: 37
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/AccountCard.jsx",
                                            lineNumber: 102,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/AccountCard.jsx",
                                    lineNumber: 98,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "account-card-rank-right",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "account-card-lp-text",
                                            children: [
                                                soloQ.leaguePoints,
                                                " LP"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/AccountCard.jsx",
                                            lineNumber: 110,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `account-card-wr-text ${winRate >= 50 ? 'win' : 'loss'}`,
                                            children: [
                                                winRate,
                                                "% WR (",
                                                soloQ.wins + soloQ.losses,
                                                ")"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/AccountCard.jsx",
                                            lineNumber: 111,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/AccountCard.jsx",
                                    lineNumber: 109,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/AccountCard.jsx",
                            lineNumber: 97,
                            columnNumber: 25
                        }, this),
                        ladderRank != null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "account-card-apex-badge",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        "Rank #",
                                        ladderRank
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/AccountCard.jsx",
                                    lineNumber: 119,
                                    columnNumber: 33
                                }, this),
                                toNextTier && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "account-card-to-next",
                                    children: toNextTier
                                }, void 0, false, {
                                    fileName: "[project]/src/components/AccountCard.jsx",
                                    lineNumber: 120,
                                    columnNumber: 48
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/AccountCard.jsx",
                            lineNumber: 118,
                            columnNumber: 29
                        }, this),
                        liveDecayStatus && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "account-card-decay-block",
                            style: {
                                background: `${liveDecayStatus.color}10`,
                                borderColor: `${liveDecayStatus.color}20`
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "account-card-decay-dot",
                                    style: {
                                        background: liveDecayStatus.color,
                                        boxShadow: `0 0 12px ${liveDecayStatus.color}`,
                                        animation: liveDecayStatus.color === '#e84057' ? 'pulse 1.5s infinite' : 'none'
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/AccountCard.jsx",
                                    lineNumber: 132,
                                    columnNumber: 33
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "account-card-decay-content",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "account-card-decay-label",
                                            children: "Tiempo de Decay"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/AccountCard.jsx",
                                            lineNumber: 141,
                                            columnNumber: 37
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "account-card-decay-value",
                                            style: {
                                                color: liveDecayStatus.color
                                            },
                                            children: liveDecayStatus.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/AccountCard.jsx",
                                            lineNumber: 142,
                                            columnNumber: 37
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/AccountCard.jsx",
                                    lineNumber: 140,
                                    columnNumber: 33
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/AccountCard.jsx",
                            lineNumber: 125,
                            columnNumber: 29
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/AccountCard.jsx",
                    lineNumber: 96,
                    columnNumber: 21
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "account-card-no-ranked",
                    children: "Sin datos de Ranked Solo"
                }, void 0, false, {
                    fileName: "[project]/src/components/AccountCard.jsx",
                    lineNumber: 150,
                    columnNumber: 21
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/AccountCard.jsx",
                lineNumber: 94,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/AccountCard.jsx",
        lineNumber: 40,
        columnNumber: 9
    }, this);
}
}),
"[project]/src/app/(app)/dashboard/page.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DashboardPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$MatchHistory$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/MatchHistory.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Toast$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Toast.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AccountCard$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/AccountCard.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AppContext$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AppContext.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useAccountData$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useAccountData.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
const SORT_STORAGE_KEY = 'lol-accounts-sort';
const SORT_OPTIONS = [
    {
        value: 'name',
        label: 'Nombre'
    },
    {
        value: 'lp',
        label: 'LP (SoloQ)'
    },
    {
        value: 'level',
        label: 'Nivel'
    },
    {
        value: 'lastGame',
        label: 'Última partida'
    }
];
function getSortKey(acc) {
    const soloQ = acc.leagues?.find((l)=>l.queueType === 'RANKED_SOLO_5x5');
    return soloQ?.leaguePoints ?? 0;
}
function DashboardPage() {
    const { addToast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Toast$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useToast"])();
    const { apiKey, accounts, updateAccount, removeAccount: contextRemoveAccount } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AppContext$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useApp"])();
    const [selectedAccount, setSelectedAccount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [refreshingPuuid, setRefreshingPuuid] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filterQuery, setFilterQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [sortBy, setSortBy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('name');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    }, [
        sortBy
    ]);
    const filteredAndSortedAccounts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        let list = accounts;
        if (filterQuery.trim()) {
            const q = filterQuery.trim().toLowerCase();
            list = list.filter((acc)=>{
                const name = (acc.gameName || '').toLowerCase();
                const tag = (acc.tagLine || '').toLowerCase();
                return name.includes(q) || tag.includes(q) || `${name}#${tag}`.includes(q);
            });
        }
        return [
            ...list
        ].sort((a, b)=>{
            switch(sortBy){
                case 'lp':
                    return getSortKey(b) - getSortKey(a);
                case 'level':
                    return (b.summonerLevel ?? 0) - (a.summonerLevel ?? 0);
                case 'lastGame':
                    {
                        const ta = a.lastRankedDate ?? 0;
                        const tb = b.lastRankedDate ?? 0;
                        return tb - ta;
                    }
                case 'name':
                default:
                    {
                        const na = (a.gameName || '').toLowerCase();
                        const nb = (b.gameName || '').toLowerCase();
                        return na.localeCompare(nb);
                    }
            }
        });
    }, [
        accounts,
        filterQuery,
        sortBy
    ]);
    const handleRefresh = async (puuid)=>{
        const acc = accounts.find((a)=>a.puuid === puuid);
        if (!acc) return;
        setRefreshingPuuid(puuid);
        try {
            const { summoner, leagues, rankMatches, lastRankedDate, ladderRank, toNextTier } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useAccountData$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAccountData"])(puuid, acc.platform, apiKey.trim());
            await updateAccount(puuid, {
                ...summoner,
                leagues,
                rankMatches,
                lastRankedDate,
                ladderRank,
                toNextTier
            });
            addToast('Cuenta actualizada', 'success');
        } catch (err) {
            console.error('Refresh failed', err);
            addToast('Error al actualizar cuenta', 'error');
        } finally{
            setRefreshingPuuid(null);
        }
    };
    const handleRemoveAccount = async (puuid)=>{
        await contextRemoveAccount(puuid);
        addToast('Cuenta eliminada', 'info');
        if (selectedAccount?.puuid === puuid) setSelectedAccount(null);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "section-title",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "section-title-line"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                        lineNumber: 111,
                        columnNumber: 17
                    }, this),
                    "Cuentas Guardadas",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "section-title-line"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                        lineNumber: 113,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                lineNumber: 110,
                columnNumber: 13
            }, this),
            selectedAccount ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "match-history-container",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$MatchHistory$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    puuid: selectedAccount.puuid,
                    platform: selectedAccount.platform,
                    apiKey: apiKey.trim(),
                    onClose: ()=>setSelectedAccount(null)
                }, void 0, false, {
                    fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                    lineNumber: 118,
                    columnNumber: 21
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                lineNumber: 117,
                columnNumber: 17
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    accounts.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "dashboard-toolbar",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: "dashboard-filter",
                                className: "dashboard-toolbar-label",
                                children: "Filtrar"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                                lineNumber: 129,
                                columnNumber: 29
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: "dashboard-filter",
                                type: "search",
                                placeholder: "Nombre o tag...",
                                value: filterQuery,
                                onChange: (e)=>setFilterQuery(e.target.value),
                                className: "dashboard-filter-input",
                                "aria-label": "Filtrar cuentas por nombre o tag"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                                lineNumber: 130,
                                columnNumber: 29
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: "dashboard-sort",
                                className: "dashboard-toolbar-label",
                                children: "Ordenar por"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                                lineNumber: 139,
                                columnNumber: 29
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                id: "dashboard-sort",
                                value: sortBy,
                                onChange: (e)=>setSortBy(e.target.value),
                                className: "dashboard-sort-select",
                                "aria-label": "Ordenar cuentas",
                                children: SORT_OPTIONS.map((opt)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: opt.value,
                                        children: opt.label
                                    }, opt.value, false, {
                                        fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                                        lineNumber: 148,
                                        columnNumber: 37
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                                lineNumber: 140,
                                columnNumber: 29
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                        lineNumber: 128,
                        columnNumber: 25
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "dashboard-grid",
                        children: filteredAndSortedAccounts.length > 0 ? filteredAndSortedAccounts.map((acc)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                onClick: ()=>setSelectedAccount(acc),
                                style: {
                                    cursor: 'pointer'
                                },
                                role: "button",
                                tabIndex: 0,
                                "aria-label": `Ver detalles de ${acc.gameName}`,
                                onKeyDown: (e)=>{
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setSelectedAccount(acc);
                                    }
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AccountCard$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    summoner: {
                                        name: acc.gameName,
                                        tagLine: acc.tagLine,
                                        profileIconId: acc.profileIconId,
                                        summonerLevel: acc.summonerLevel
                                    },
                                    leagues: acc.leagues || [],
                                    lastRankedDate: acc.lastRankedDate,
                                    rankMatches: acc.rankMatches,
                                    ladderRank: acc.ladderRank,
                                    toNextTier: acc.toNextTier,
                                    onDelete: (e)=>{
                                        e.stopPropagation();
                                        handleRemoveAccount(acc.puuid);
                                    },
                                    onRefresh: (e)=>{
                                        e.stopPropagation();
                                        handleRefresh(acc.puuid);
                                    },
                                    isRefreshing: refreshingPuuid === acc.puuid
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                                    lineNumber: 170,
                                    columnNumber: 33
                                }, this)
                            }, acc.puuid, false, {
                                fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                                lineNumber: 156,
                                columnNumber: 29
                            }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "empty-state",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "empty-state-icon",
                                    children: "📭"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                                    lineNumber: 196,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "empty-state-title",
                                    children: accounts.length === 0 ? 'No hay cuentas guardadas' : 'Ninguna cuenta coincide con el filtro'
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                                    lineNumber: 197,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "empty-state-text",
                                    children: accounts.length === 0 ? 'Agregue una cuenta en la barra lateral para comenzar.' : 'Pruebe otro término de búsqueda.'
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                                    lineNumber: 200,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                            lineNumber: 195,
                            columnNumber: 25
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/(app)/dashboard/page.jsx",
                        lineNumber: 153,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true)
        ]
    }, void 0, true);
}
}),
];

//# sourceMappingURL=src_d28ab45f._.js.map