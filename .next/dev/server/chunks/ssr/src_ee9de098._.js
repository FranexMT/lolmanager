module.exports = [
"[project]/src/services/analytics.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Analytics service for calculating player statistics
/**
 * Calculate Damage Per Minute (DPM) for a player across matches
 * @param {Array} matches - Array of match objects
 * @param {string} puuid - Player's PUUID
 * @returns {Object} - DPM statistics
 */ __turbopack_context__.s([
    "calculateCSPerMin",
    ()=>calculateCSPerMin,
    "calculateDPM",
    ()=>calculateDPM,
    "calculateKDA",
    ()=>calculateKDA,
    "filterMatchesByDays",
    ()=>filterMatchesByDays,
    "getChampionStats",
    ()=>getChampionStats,
    "getDamageBreakdown",
    ()=>getDamageBreakdown,
    "getPerformanceMetrics",
    ()=>getPerformanceMetrics,
    "groupMatchesByRole",
    ()=>groupMatchesByRole
]);
const calculateDPM = (matches, puuid)=>{
    if (!matches || matches.length === 0) return null;
    const dpmData = matches.map((match)=>{
        const participant = match.info.participants.find((p)=>p.puuid === puuid);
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
    const avgDPM = dpmData.reduce((sum, d)=>sum + d.dpm, 0) / dpmData.length;
    const maxDPM = Math.max(...dpmData.map((d)=>d.dpm));
    const minDPM = Math.min(...dpmData.map((d)=>d.dpm));
    return {
        average: Math.round(avgDPM),
        max: maxDPM,
        min: minDPM,
        data: dpmData
    };
};
const getChampionStats = (matches, puuid)=>{
    if (!matches || matches.length === 0) return [];
    const championMap = {};
    matches.forEach((match)=>{
        const participant = match.info.participants.find((p)=>p.puuid === puuid);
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
        champ.cs += participant.totalMinionsKilled + participant.neutralMinionsKilled;
        champ.visionScore += participant.visionScore;
        champ.gold += participant.goldEarned;
    });
    return Object.values(championMap).map((champ)=>({
            ...champ,
            winrate: Math.round(champ.wins / champ.games * 100),
            kda: champ.deaths === 0 ? 'Perfect' : ((champ.kills + champ.assists) / champ.deaths).toFixed(2),
            avgKills: (champ.kills / champ.games).toFixed(1),
            avgDeaths: (champ.deaths / champ.games).toFixed(1),
            avgAssists: (champ.assists / champ.games).toFixed(1),
            avgDamage: Math.round(champ.totalDamage / champ.games),
            avgCS: Math.round(champ.cs / champ.games),
            avgVision: Math.round(champ.visionScore / champ.games),
            avgGold: Math.round(champ.gold / champ.games)
        })).sort((a, b)=>b.games - a.games);
};
const calculateKDA = (kills, deaths, assists)=>{
    if (deaths === 0) return 'Perfect';
    return ((kills + assists) / deaths).toFixed(2);
};
const getPerformanceMetrics = (match, puuid)=>{
    const participant = match.info.participants.find((p)=>p.puuid === puuid);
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
const calculateCSPerMin = (cs, gameDuration)=>{
    const minutes = gameDuration / 60;
    return (cs / minutes).toFixed(1);
};
const getDamageBreakdown = (participant)=>{
    const total = participant.totalDamageDealtToChampions;
    const physical = participant.physicalDamageDealtToChampions;
    const magic = participant.magicDamageDealtToChampions;
    const trueDmg = participant.trueDamageDealtToChampions;
    return {
        physical: {
            value: physical,
            percentage: Math.round(physical / total * 100)
        },
        magic: {
            value: magic,
            percentage: Math.round(magic / total * 100)
        },
        true: {
            value: trueDmg,
            percentage: Math.round(trueDmg / total * 100)
        },
        total
    };
};
const filterMatchesByDays = (matches, days)=>{
    if (!matches || !days) return matches;
    const cutoffTime = Date.now() - days * 24 * 60 * 60 * 1000;
    return matches.filter((match)=>match.info.gameEndTimestamp >= cutoffTime);
};
const groupMatchesByRole = (matches, puuid)=>{
    const grouped = {
        TOP: [],
        JUNGLE: [],
        MIDDLE: [],
        BOTTOM: [],
        UTILITY: [],
        UNKNOWN: []
    };
    matches.forEach((match)=>{
        const participant = match.info.participants.find((p)=>p.puuid === puuid);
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
"[project]/src/components/charts/ChampionStatsChart.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/chart/BarChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Bar.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/XAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/YAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/CartesianGrid.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Tooltip.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Legend.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/ResponsiveContainer.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Cell.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/charts/chartTheme.js [app-ssr] (ecmascript)");
;
;
;
;
const ChampionStatsChart = ({ data, dataKey = 'winrate', height = 300, maxItems = 10 })=>{
    if (!data || data.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                height: `${height}px`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#9e9eb1',
                fontSize: '14px'
            },
            children: "No hay datos de campeones disponibles"
        }, void 0, false, {
            fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
            lineNumber: 8,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0));
    }
    // Get label for the data key
    const getLabel = (key)=>{
        const labels = {
            winrate: 'Winrate %',
            games: 'Partidas',
            kda: 'KDA',
            avgDamage: 'Daño Promedio',
            avgCS: 'CS Promedio',
            avgGold: 'Oro Promedio'
        };
        return labels[key] || key;
    };
    // Sort and limit data
    const sortedData = [
        ...data
    ].sort((a, b)=>{
        if (dataKey === 'kda') {
            const aKDA = a.kda === 'Perfect' ? 999 : parseFloat(a.kda);
            const bKDA = b.kda === 'Perfect' ? 999 : parseFloat(b.kda);
            return bKDA - aKDA;
        }
        return (b[dataKey] || 0) - (a[dataKey] || 0);
    }).slice(0, maxItems);
    // Prepare chart data
    const chartData = sortedData.map((champ)=>({
            name: champ.championName,
            value: dataKey === 'kda' ? champ.kda === 'Perfect' ? 999 : parseFloat(champ.kda) : champ[dataKey],
            games: champ.games,
            displayValue: champ[dataKey]
        }));
    const CustomTooltip = ({ active, payload })=>{
        if (!active || !payload || !payload.length) return null;
        const data = payload[0].payload;
        const champion = sortedData.find((c)=>c.championName === data.name);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartTheme"].tooltip.contentStyle,
                minWidth: '200px'
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        color: '#fff',
                        fontWeight: '600',
                        marginBottom: '8px',
                        fontSize: '13px'
                    },
                    children: data.name
                }, void 0, false, {
                    fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
                    lineNumber: 67,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        fontSize: '12px',
                        color: '#9e9eb1',
                        marginBottom: '8px'
                    },
                    children: [
                        champion.games,
                        " partidas"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
                    lineNumber: 75,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].primary,
                        fontSize: '14px',
                        fontWeight: '600',
                        marginBottom: '4px'
                    },
                    children: [
                        getLabel(dataKey),
                        ": ",
                        data.displayValue
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
                    lineNumber: 78,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0)),
                dataKey === 'winrate' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        fontSize: '11px',
                        color: '#9e9eb1'
                    },
                    children: [
                        champion.wins,
                        "W / ",
                        champion.losses,
                        "L"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
                    lineNumber: 87,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
            lineNumber: 63,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0));
    };
    // Get color based on value
    const getColor = (value, index)=>{
        if (dataKey === 'winrate') {
            if (value >= 60) return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].success;
            if (value >= 50) return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].primary;
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].danger;
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].primary;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
        width: "100%",
        height: height,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BarChart"], {
            data: chartData,
            margin: {
                top: 5,
                right: 20,
                bottom: 5,
                left: 0
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartTheme"].grid
                }, void 0, false, {
                    fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
                    lineNumber: 108,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
                    dataKey: "name",
                    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartTheme"].axis,
                    tick: {
                        fill: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartTheme"].axis.tick.fill,
                        fontSize: 10
                    },
                    angle: -45,
                    textAnchor: "end",
                    height: 80
                }, void 0, false, {
                    fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
                    lineNumber: 109,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {
                    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartTheme"].axis,
                    tick: {
                        fill: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartTheme"].axis.tick.fill
                    },
                    tickFormatter: (value)=>{
                        if (dataKey === 'kda' && value === 999) return 'Perfect';
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(value);
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
                    lineNumber: 117,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                    content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CustomTooltip, {}, void 0, false, {
                        fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
                        lineNumber: 125,
                        columnNumber: 35
                    }, void 0)
                }, void 0, false, {
                    fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
                    lineNumber: 125,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Legend"], {
                    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartTheme"].legend,
                    formatter: ()=>getLabel(dataKey)
                }, void 0, false, {
                    fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
                    lineNumber: 126,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                    dataKey: "value",
                    radius: [
                        8,
                        8,
                        0,
                        0
                    ],
                    children: chartData.map((entry, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Cell"], {
                            fill: getColor(entry.value, index)
                        }, `cell-${index}`, false, {
                            fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
                            lineNumber: 132,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)))
                }, void 0, false, {
                    fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
                    lineNumber: 127,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
            lineNumber: 107,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/charts/ChampionStatsChart.jsx",
        lineNumber: 106,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = ChampionStatsChart;
}),
"[project]/src/components/StatsCard.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
const StatsCard = ({ title, value, subtitle, icon, variant = 'primary', className = '', style = {} })=>{
    const getColorScheme = ()=>{
        const schemes = {
            primary: {
                bg: '#5383e820',
                border: '#5383e840',
                color: '#5383e8'
            },
            success: {
                bg: '#0ac8b920',
                border: '#0ac8b940',
                color: '#0ac8b9'
            },
            warning: {
                bg: '#e1925520',
                border: '#e1925540',
                color: '#e19255'
            },
            danger: {
                bg: '#e8405720',
                border: '#e8405740',
                color: '#e84057'
            },
            gold: {
                bg: '#c8aa6e20',
                border: '#c8aa6e40',
                color: '#c8aa6e'
            }
        };
        return schemes[variant] || schemes.primary;
    };
    const colors = getColorScheme();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `stats-card-base ${className}`,
        role: "region",
        "aria-label": `Estadística de ${title}: ${value}`,
        style: {
            background: colors.bg,
            border: `1px solid ${colors.border}`,
            ...style
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stats-card-header",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stats-card-title-text",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/components/StatsCard.jsx",
                        lineNumber: 57,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontSize: '20px',
                            opacity: 0.6
                        },
                        children: icon
                    }, void 0, false, {
                        fileName: "[project]/src/components/StatsCard.jsx",
                        lineNumber: 61,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/StatsCard.jsx",
                lineNumber: 56,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stats-card-value-text",
                style: {
                    color: colors.color
                },
                children: value
            }, void 0, false, {
                fileName: "[project]/src/components/StatsCard.jsx",
                lineNumber: 67,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stats-card-subtitle-text",
                children: subtitle
            }, void 0, false, {
                fileName: "[project]/src/components/StatsCard.jsx",
                lineNumber: 75,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/StatsCard.jsx",
        lineNumber: 46,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = StatsCard;
}),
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
"[project]/src/views/ChampionAnalytics.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$riotApi$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/riotApi.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$analytics$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/analytics.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$ChampionStatsChart$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/charts/ChampionStatsChart.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StatsCard$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/StatsCard.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ChampionIcon$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ChampionIcon.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LoadingSpinner$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/LoadingSpinner.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Toast$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Toast.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/charts/chartTheme.js [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
const ChampionAnalytics = ({ accounts, apiKey })=>{
    const [selectedAccount, setSelectedAccount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [matches, setMatches] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [championStats, setChampionStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [matchCount, setMatchCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(20);
    const [selectedMetric, setSelectedMetric] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('winrate');
    const { addToast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Toast$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useToast"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (accounts && accounts.length > 0 && !selectedAccount) {
            setSelectedAccount(accounts[0]);
        }
    }, [
        accounts
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (selectedAccount) {
            fetchMatches();
        }
    }, [
        selectedAccount,
        matchCount
    ]);
    const fetchMatches = async ()=>{
        if (!selectedAccount) return;
        setLoading(true);
        try {
            const sanitizedKey = apiKey.trim();
            const matchIds = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$riotApi$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["riotService"].getMatches(selectedAccount.puuid, selectedAccount.platform, matchCount, sanitizedKey, 420);
            if (!matchIds || matchIds.length === 0) {
                addToast('No se encontraron partidas rankeadas', 'warning');
                setMatches([]);
                setChampionStats([]);
                setLoading(false);
                return;
            }
            const matchDetails = [];
            for (const id of matchIds){
                try {
                    const match = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$riotApi$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["riotService"].getMatch(id, selectedAccount.platform, sanitizedKey);
                    matchDetails.push(match);
                    await new Promise((resolve)=>setTimeout(resolve, 250));
                } catch (err) {
                    console.warn(`Failed to fetch match ${id}`, err);
                }
            }
            setMatches(matchDetails);
            const stats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$analytics$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getChampionStats"])(matchDetails, selectedAccount.puuid);
            setChampionStats(stats);
        } catch (error) {
            console.error('Error fetching matches:', error);
            addToast('Error al cargar partidas', 'error');
        } finally{
            setLoading(false);
        }
    };
    const totalGames = championStats.reduce((sum, c)=>sum + c.games, 0);
    const totalWins = championStats.reduce((sum, c)=>sum + c.wins, 0);
    const overallWinrate = totalGames > 0 ? Math.round(totalWins / totalGames * 100) : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            padding: '20px',
            maxWidth: '1400px',
            margin: '0 auto'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    marginBottom: '24px'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        style: {
                            fontSize: '28px',
                            fontWeight: '800',
                            color: '#fff',
                            marginBottom: '8px',
                            letterSpacing: '-0.5px'
                        },
                        children: "🏆 Análisis por Campeón"
                    }, void 0, false, {
                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                        lineNumber: 85,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            color: '#9e9eb1',
                            fontSize: '14px'
                        },
                        children: "Estadísticas detalladas de cada campeón jugado"
                    }, void 0, false, {
                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                        lineNumber: 94,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                lineNumber: 84,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "panel",
                style: {
                    padding: '20px',
                    marginBottom: '24px'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: 'flex',
                        gap: '12px',
                        alignItems: 'center',
                        flexWrap: 'wrap'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                            value: selectedAccount?.puuid || '',
                            onChange: (e)=>{
                                const account = accounts.find((a)=>a.puuid === e.target.value);
                                setSelectedAccount(account);
                            },
                            style: {
                                background: '#31313c',
                                color: '#fff',
                                padding: '12px 16px',
                                borderRadius: '8px',
                                border: '1px solid #31313c',
                                fontSize: '14px',
                                flex: 1,
                                minWidth: '200px',
                                cursor: 'pointer'
                            },
                            children: accounts.map((acc)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: acc.puuid,
                                    children: [
                                        acc.gameName,
                                        "#",
                                        acc.tagLine
                                    ]
                                }, acc.puuid, true, {
                                    fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                    lineNumber: 121,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)))
                        }, void 0, false, {
                            fileName: "[project]/src/views/ChampionAnalytics.jsx",
                            lineNumber: 102,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                            value: matchCount,
                            onChange: (e)=>setMatchCount(parseInt(e.target.value)),
                            style: {
                                background: '#31313c',
                                color: '#fff',
                                padding: '12px 16px',
                                borderRadius: '8px',
                                border: '1px solid #31313c',
                                fontSize: '14px',
                                cursor: 'pointer'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: 10,
                                    children: "Últimas 10 partidas"
                                }, void 0, false, {
                                    fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                    lineNumber: 140,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: 20,
                                    children: "Últimas 20 partidas"
                                }, void 0, false, {
                                    fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                    lineNumber: 141,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: 50,
                                    children: "Últimas 50 partidas"
                                }, void 0, false, {
                                    fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                    lineNumber: 142,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/views/ChampionAnalytics.jsx",
                            lineNumber: 127,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: fetchMatches,
                            disabled: loading,
                            style: {
                                background: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].primary,
                                color: '#fff',
                                padding: '12px 24px',
                                borderRadius: '8px',
                                fontWeight: '600',
                                fontSize: '14px',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                opacity: loading ? 0.6 : 1
                            },
                            children: loading ? 'Cargando...' : '↻ Actualizar'
                        }, void 0, false, {
                            fileName: "[project]/src/views/ChampionAnalytics.jsx",
                            lineNumber: 145,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/views/ChampionAnalytics.jsx",
                    lineNumber: 101,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                lineNumber: 100,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    padding: '60px 20px',
                    textAlign: 'center'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LoadingSpinner$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    size: "large",
                    text: "Cargando partidas..."
                }, void 0, false, {
                    fileName: "[project]/src/views/ChampionAnalytics.jsx",
                    lineNumber: 166,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                lineNumber: 165,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            !loading && championStats.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: '16px',
                            marginBottom: '24px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StatsCard$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                title: "Total Partidas",
                                value: totalGames,
                                subtitle: "Rankeadas",
                                icon: "🎮",
                                variant: "primary"
                            }, void 0, false, {
                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                lineNumber: 179,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StatsCard$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                title: "Winrate Global",
                                value: `${overallWinrate}%`,
                                subtitle: `${totalWins}W / ${totalGames - totalWins}L`,
                                icon: "📊",
                                variant: overallWinrate >= 50 ? 'success' : 'danger'
                            }, void 0, false, {
                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                lineNumber: 186,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StatsCard$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                title: "Campeones Jugados",
                                value: championStats.length,
                                subtitle: "Únicos",
                                icon: "🏆",
                                variant: "gold"
                            }, void 0, false, {
                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                lineNumber: 193,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                        lineNumber: 173,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "panel",
                        style: {
                            padding: '24px',
                            marginBottom: '24px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    marginBottom: '20px'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        style: {
                                            display: 'block',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            color: '#9e9eb1',
                                            marginBottom: '12px',
                                            textTransform: 'uppercase'
                                        },
                                        children: "Métrica a Visualizar"
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                        lineNumber: 205,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: selectedMetric,
                                        onChange: (e)=>setSelectedMetric(e.target.value),
                                        style: {
                                            background: '#31313c',
                                            color: '#fff',
                                            padding: '12px 16px',
                                            borderRadius: '8px',
                                            border: '1px solid #31313c',
                                            fontSize: '14px',
                                            width: '100%',
                                            maxWidth: '300px',
                                            cursor: 'pointer'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "winrate",
                                                children: "Winrate (%)"
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                lineNumber: 230,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "games",
                                                children: "Partidas Jugadas"
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                lineNumber: 231,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "avgDamage",
                                                children: "Daño Promedio"
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                lineNumber: 232,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "avgCS",
                                                children: "CS Promedio"
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                lineNumber: 233,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "avgGold",
                                                children: "Oro Promedio"
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                lineNumber: 234,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                        lineNumber: 215,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                lineNumber: 204,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$ChampionStatsChart$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                data: championStats,
                                dataKey: selectedMetric,
                                height: 400,
                                maxItems: 15
                            }, void 0, false, {
                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                lineNumber: 237,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                        lineNumber: 203,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "panel",
                        style: {
                            padding: '24px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                style: {
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    color: '#fff',
                                    marginBottom: '20px'
                                },
                                children: "Todos los Campeones"
                            }, void 0, false, {
                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                lineNumber: 247,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '12px'
                                },
                                children: championStats.map((champ)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '16px',
                                            padding: '16px',
                                            background: '#31313c20',
                                            borderRadius: '8px',
                                            border: '1px solid #31313c'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ChampionIcon$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                championId: champ.championId,
                                                championName: champ.championName,
                                                size: 56
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                lineNumber: 269,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    flex: 1
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontWeight: '700',
                                                            color: '#fff',
                                                            marginBottom: '6px',
                                                            fontSize: '15px'
                                                        },
                                                        children: champ.championName
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                        lineNumber: 275,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            display: 'flex',
                                                            gap: '16px',
                                                            fontSize: '12px',
                                                            color: '#9e9eb1',
                                                            flexWrap: 'wrap'
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: [
                                                                    champ.games,
                                                                    " partidas"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                                lineNumber: 285,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                style: {
                                                                    color: champ.winrate >= 50 ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].success : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].danger
                                                                },
                                                                children: [
                                                                    champ.winrate,
                                                                    "% WR"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                                lineNumber: 286,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: [
                                                                    champ.avgKills,
                                                                    " / ",
                                                                    champ.avgDeaths,
                                                                    " / ",
                                                                    champ.avgAssists,
                                                                    " KDA"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                                lineNumber: 289,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: typeof champ.kda === 'string' ? champ.kda : `${champ.kda} KDA`
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                                lineNumber: 290,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                        lineNumber: 278,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                lineNumber: 274,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    textAlign: 'right',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '8px'
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            padding: '6px 12px',
                                                            borderRadius: '6px',
                                                            background: champ.winrate >= 50 ? `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].success}20` : `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].danger}20`,
                                                            border: `1px solid ${champ.winrate >= 50 ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].success : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].danger}40`,
                                                            color: champ.winrate >= 50 ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].success : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$charts$2f$chartTheme$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartColors"].danger,
                                                            fontSize: '12px',
                                                            fontWeight: '700'
                                                        },
                                                        children: [
                                                            champ.wins,
                                                            "W - ",
                                                            champ.losses,
                                                            "L"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                        lineNumber: 299,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '11px',
                                                            color: '#9e9eb1'
                                                        },
                                                        children: [
                                                            champ.avgDamage.toLocaleString(),
                                                            " daño"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                        lineNumber: 310,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                                lineNumber: 293,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, champ.championName, true, {
                                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                        lineNumber: 257,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)))
                            }, void 0, false, {
                                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                                lineNumber: 255,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                        lineNumber: 246,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true),
            !loading && championStats.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                        children: "🏆"
                    }, void 0, false, {
                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                        lineNumber: 323,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            color: '#9e9eb1',
                            fontSize: '16px',
                            marginBottom: '8px'
                        },
                        children: "No hay datos disponibles"
                    }, void 0, false, {
                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                        lineNumber: 324,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            color: '#9e9eb1',
                            fontSize: '14px'
                        },
                        children: "Selecciona una cuenta y presiona actualizar"
                    }, void 0, false, {
                        fileName: "[project]/src/views/ChampionAnalytics.jsx",
                        lineNumber: 327,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/views/ChampionAnalytics.jsx",
                lineNumber: 322,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/views/ChampionAnalytics.jsx",
        lineNumber: 83,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = ChampionAnalytics;
}),
];

//# sourceMappingURL=src_ee9de098._.js.map