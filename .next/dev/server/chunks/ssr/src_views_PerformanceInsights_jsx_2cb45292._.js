module.exports = [
"[project]/src/views/PerformanceInsights.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LoadingSpinner$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/LoadingSpinner.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$riotApi$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/riotApi.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Toast$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Toast.jsx [app-ssr] (ecmascript)");
;
;
;
;
;
const PerformanceInsights = ({ accounts, apiKey })=>{
    const [selectedAccount, setSelectedAccount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [insights, setInsights] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const { addToast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Toast$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useToast"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (accounts?.length > 0 && !selectedAccount) {
            setSelectedAccount(accounts[0]);
        }
    }, [
        accounts
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (selectedAccount && apiKey) {
            fetchData();
        }
    }, [
        selectedAccount
    ]);
    const fetchData = async ()=>{
        setLoading(true);
        try {
            const ids = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$riotApi$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["riotService"].getMatches(selectedAccount.puuid, selectedAccount.platform, 50, apiKey.trim(), 420);
            const details = [];
            const chunkSize = 5;
            for(let i = 0; i < ids.length; i += chunkSize){
                const chunk = ids.slice(i, i + chunkSize);
                const results = await Promise.all(chunk.map((id)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$riotApi$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["riotService"].getMatch(id, selectedAccount.platform, apiKey.trim())));
                details.push(...results.filter(Boolean));
                if (i + chunkSize < ids.length) {
                    await new Promise((r)=>setTimeout(r, 400));
                }
            }
            calculateInsights(details);
        } catch (error) {
            addToast('Error al cargar datos', 'error');
        } finally{
            setLoading(false);
        }
    };
    const calculateInsights = (matchData)=>{
        const puuid = selectedAccount.puuid;
        const roleStats = {};
        const dayStats = {
            0: {
                wins: 0,
                total: 0
            },
            1: {
                wins: 0,
                total: 0
            },
            2: {
                wins: 0,
                total: 0
            },
            3: {
                wins: 0,
                total: 0
            },
            4: {
                wins: 0,
                total: 0
            },
            5: {
                wins: 0,
                total: 0
            },
            6: {
                wins: 0,
                total: 0
            }
        };
        let totalDuration = 0;
        let wins = 0;
        let maxWinStreak = 0;
        let maxLossStreak = 0;
        let tempStreak = 0;
        let lastWin = null;
        let totalKills = 0, totalDeaths = 0, totalAssists = 0;
        matchData.forEach((match)=>{
            const p = match.info?.participants?.find((x)=>x.puuid === puuid);
            if (!p) return;
            const role = p.teamPosition || 'FLEX';
            if (!roleStats[role]) roleStats[role] = {
                wins: 0,
                total: 0
            };
            roleStats[role].total++;
            if (p.win) roleStats[role].wins++;
            const day = new Date(match.info.gameEndTimestamp).getDay();
            dayStats[day].total++;
            if (p.win) dayStats[day].wins++;
            totalDuration += match.info.gameDuration;
            if (p.win) wins++;
            totalKills += p.kills;
            totalDeaths += p.deaths;
            totalAssists += p.assists;
            if (lastWin === null) {
                tempStreak = 1;
                lastWin = p.win;
            } else if (p.win === lastWin) {
                tempStreak++;
            } else {
                if (lastWin) maxWinStreak = Math.max(maxWinStreak, tempStreak);
                else maxLossStreak = Math.max(maxLossStreak, tempStreak);
                tempStreak = 1;
                lastWin = p.win;
            }
        });
        if (lastWin) maxWinStreak = Math.max(maxWinStreak, tempStreak);
        else maxLossStreak = Math.max(maxLossStreak, tempStreak);
        let bestRole = null, bestWinrate = 0;
        Object.entries(roleStats).forEach(([role, stats])=>{
            if (stats.total >= 3) {
                const wr = stats.wins / stats.total;
                if (wr > bestWinrate) {
                    bestWinrate = wr;
                    bestRole = role;
                }
            }
        });
        let bestDay = null, bestDayWr = 0;
        const dayNames = [
            'Domingo',
            'Lunes',
            'Martes',
            'Miércoles',
            'Jueves',
            'Viernes',
            'Sábado'
        ];
        Object.entries(dayStats).forEach(([day, stats])=>{
            if (stats.total >= 2) {
                const wr = stats.wins / stats.total;
                if (wr > bestDayWr) {
                    bestDayWr = wr;
                    bestDay = dayNames[parseInt(day)];
                }
            }
        });
        const avgKDA = totalDeaths > 0 ? ((totalKills + totalAssists) / totalDeaths).toFixed(2) : 'Perfect';
        setInsights({
            totalGames: matchData.length,
            wins,
            winrate: Math.round(wins / matchData.length * 100),
            avgDuration: Math.round(totalDuration / matchData.length / 60),
            bestRole,
            bestRoleWr: Math.round(bestWinrate * 100),
            bestDay,
            bestDayWr: Math.round(bestDayWr * 100),
            maxWinStreak,
            maxLossStreak,
            avgKDA,
            roleStats
        });
    };
    const roleNames = {
        TOP: 'Top',
        JUNGLE: 'Jungla',
        MIDDLE: 'Mid',
        BOTTOM: 'ADC',
        UTILITY: 'Support',
        FLEX: 'Flex'
    };
    const roleIcons = {
        TOP: '🛡️',
        JUNGLE: '🌲',
        MIDDLE: '⚡',
        BOTTOM: '🏹',
        UTILITY: '💚',
        FLEX: '🎯'
    };
    const StatCard = ({ icon, label, value, subtext, gradient })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "panel",
            style: {
                padding: '24px',
                background: 'rgba(30, 32, 40, 0.6)',
                backdropFilter: 'blur(12px)',
                borderRadius: '16px',
                border: '1px solid rgba(255,255,255,0.05)',
                textAlign: 'center',
                transition: 'all 0.3s'
            },
            onMouseEnter: (e)=>e.currentTarget.style.transform = 'translateY(-4px)',
            onMouseLeave: (e)=>e.currentTarget.style.transform = 'translateY(0)',
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        fontSize: '32px',
                        marginBottom: '12px'
                    },
                    children: icon
                }, void 0, false, {
                    fileName: "[project]/src/views/PerformanceInsights.jsx",
                    lineNumber: 154,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        color: '#64748b',
                        fontSize: '11px',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        marginBottom: '8px'
                    },
                    children: label
                }, void 0, false, {
                    fileName: "[project]/src/views/PerformanceInsights.jsx",
                    lineNumber: 155,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        fontSize: '32px',
                        fontWeight: '800',
                        background: gradient,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    },
                    children: value
                }, void 0, false, {
                    fileName: "[project]/src/views/PerformanceInsights.jsx",
                    lineNumber: 164,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0)),
                subtext && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        color: '#64748b',
                        fontSize: '12px',
                        marginTop: '4px'
                    },
                    children: subtext
                }, void 0, false, {
                    fileName: "[project]/src/views/PerformanceInsights.jsx",
                    lineNumber: 173,
                    columnNumber: 25
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/views/PerformanceInsights.jsx",
            lineNumber: 142,
            columnNumber: 9
        }, ("TURBOPACK compile-time value", void 0));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            padding: '24px',
            maxWidth: '1100px',
            margin: '0 auto'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    marginBottom: '32px',
                    textAlign: 'center',
                    padding: '40px 24px',
                    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))',
                    borderRadius: '20px',
                    border: '1px solid rgba(59, 130, 246, 0.2)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontSize: '48px',
                            marginBottom: '12px'
                        },
                        children: "📊"
                    }, void 0, false, {
                        fileName: "[project]/src/views/PerformanceInsights.jsx",
                        lineNumber: 188,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        style: {
                            fontSize: '32px',
                            fontWeight: '800',
                            color: '#fff',
                            marginBottom: '8px',
                            background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        },
                        children: "Performance Insights"
                    }, void 0, false, {
                        fileName: "[project]/src/views/PerformanceInsights.jsx",
                        lineNumber: 189,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            color: '#9e9eb1',
                            fontSize: '14px'
                        },
                        children: "Análisis profundo de tus últimas 50 partidas ranked"
                    }, void 0, false, {
                        fileName: "[project]/src/views/PerformanceInsights.jsx",
                        lineNumber: 200,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/views/PerformanceInsights.jsx",
                lineNumber: 180,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "panel",
                style: {
                    padding: '20px',
                    marginBottom: '24px',
                    background: 'rgba(30, 32, 40, 0.6)',
                    backdropFilter: 'blur(12px)',
                    borderRadius: '16px'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    value: selectedAccount?.puuid || '',
                    onChange: (e)=>setSelectedAccount(accounts.find((a)=>a.puuid === e.target.value)),
                    style: {
                        background: 'rgba(49, 49, 60, 0.8)',
                        color: '#fff',
                        padding: '14px 18px',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.05)',
                        fontSize: '15px',
                        fontWeight: '600',
                        width: '100%',
                        maxWidth: '350px'
                    },
                    children: accounts.map((acc)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            value: acc.puuid,
                            children: [
                                acc.gameName,
                                "#",
                                acc.tagLine
                            ]
                        }, acc.puuid, true, {
                            fileName: "[project]/src/views/PerformanceInsights.jsx",
                            lineNumber: 229,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)))
                }, void 0, false, {
                    fileName: "[project]/src/views/PerformanceInsights.jsx",
                    lineNumber: 213,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/views/PerformanceInsights.jsx",
                lineNumber: 206,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    padding: '80px',
                    textAlign: 'center'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LoadingSpinner$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    size: "large",
                    text: "Analizando partidas..."
                }, void 0, false, {
                    fileName: "[project]/src/views/PerformanceInsights.jsx",
                    lineNumber: 236,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/views/PerformanceInsights.jsx",
                lineNumber: 235,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            !loading && insights && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                    gap: '16px'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                        icon: "🎯",
                        label: "Winrate",
                        value: `${insights.winrate}%`,
                        subtext: `${insights.wins}V / ${insights.totalGames - insights.wins}D`,
                        gradient: insights.winrate >= 50 ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #ef4444, #dc2626)'
                    }, void 0, false, {
                        fileName: "[project]/src/views/PerformanceInsights.jsx",
                        lineNumber: 242,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                        icon: "⚔️",
                        label: "KDA Promedio",
                        value: insights.avgKDA,
                        gradient: "linear-gradient(135deg, #f59e0b, #d97706)"
                    }, void 0, false, {
                        fileName: "[project]/src/views/PerformanceInsights.jsx",
                        lineNumber: 251,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                        icon: roleIcons[insights.bestRole] || '🎮',
                        label: "Mejor Rol",
                        value: roleNames[insights.bestRole] || 'N/A',
                        subtext: `${insights.bestRoleWr}% winrate`,
                        gradient: "linear-gradient(135deg, #8b5cf6, #6366f1)"
                    }, void 0, false, {
                        fileName: "[project]/src/views/PerformanceInsights.jsx",
                        lineNumber: 257,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                        icon: "📅",
                        label: "Mejor Día",
                        value: insights.bestDay || 'N/A',
                        subtext: `${insights.bestDayWr}% winrate`,
                        gradient: "linear-gradient(135deg, #3b82f6, #2563eb)"
                    }, void 0, false, {
                        fileName: "[project]/src/views/PerformanceInsights.jsx",
                        lineNumber: 264,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                        icon: "⏱️",
                        label: "Duración Prom.",
                        value: `${insights.avgDuration}min`,
                        gradient: "linear-gradient(135deg, #64748b, #475569)"
                    }, void 0, false, {
                        fileName: "[project]/src/views/PerformanceInsights.jsx",
                        lineNumber: 271,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                        icon: "🔥",
                        label: "Racha Victorias",
                        value: insights.maxWinStreak,
                        gradient: "linear-gradient(135deg, #10b981, #059669)"
                    }, void 0, false, {
                        fileName: "[project]/src/views/PerformanceInsights.jsx",
                        lineNumber: 277,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                        icon: "💀",
                        label: "Racha Derrotas",
                        value: insights.maxLossStreak,
                        gradient: "linear-gradient(135deg, #ef4444, #dc2626)"
                    }, void 0, false, {
                        fileName: "[project]/src/views/PerformanceInsights.jsx",
                        lineNumber: 283,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                        icon: "🎮",
                        label: "Partidas Analizadas",
                        value: insights.totalGames,
                        gradient: "linear-gradient(135deg, #a78bfa, #8b5cf6)"
                    }, void 0, false, {
                        fileName: "[project]/src/views/PerformanceInsights.jsx",
                        lineNumber: 289,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/views/PerformanceInsights.jsx",
                lineNumber: 241,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/views/PerformanceInsights.jsx",
        lineNumber: 178,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = PerformanceInsights;
}),
];

//# sourceMappingURL=src_views_PerformanceInsights_jsx_2cb45292._.js.map