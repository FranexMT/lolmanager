import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import { riotService } from '../services/riotApi';
import { useToast } from '../components/Toast';

const PerformanceInsights = ({ accounts, apiKey }) => {
    const [selectedAccount, setSelectedAccount] = useState(null);
    const [loading, setLoading] = useState(false);
    const [insights, setInsights] = useState(null);
    const { addToast } = useToast();

    useEffect(() => {
        if (accounts?.length > 0 && !selectedAccount) {
            setSelectedAccount(accounts[0]);
        }
    }, [accounts]);

    useEffect(() => {
        if (selectedAccount && apiKey) {
            fetchData();
        }
    }, [selectedAccount]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const ids = await riotService.getMatches(
                selectedAccount.puuid,
                selectedAccount.platform,
                50,
                apiKey.trim(),
                420
            );

            const details = [];
            const chunkSize = 5;
            for (let i = 0; i < ids.length; i += chunkSize) {
                const chunk = ids.slice(i, i + chunkSize);
                const results = await Promise.all(
                    chunk.map(id => riotService.getMatch(id, selectedAccount.platform, apiKey.trim()))
                );
                details.push(...results.filter(Boolean));
                if (i + chunkSize < ids.length) {
                    await new Promise(r => setTimeout(r, 400));
                }
            }
            calculateInsights(details);
        } catch (error) {
            addToast('Error al cargar datos', 'error');
        } finally {
            setLoading(false);
        }
    };

    const calculateInsights = (matchData) => {
        const puuid = selectedAccount.puuid;
        const roleStats = {};
        const dayStats = { 0: { wins: 0, total: 0 }, 1: { wins: 0, total: 0 }, 2: { wins: 0, total: 0 }, 3: { wins: 0, total: 0 }, 4: { wins: 0, total: 0 }, 5: { wins: 0, total: 0 }, 6: { wins: 0, total: 0 } };
        let totalDuration = 0;
        let wins = 0;
        let maxWinStreak = 0;
        let maxLossStreak = 0;
        let tempStreak = 0;
        let lastWin = null;
        let totalKills = 0, totalDeaths = 0, totalAssists = 0;

        matchData.forEach(match => {
            const p = match.info?.participants?.find(x => x.puuid === puuid);
            if (!p) return;

            const role = p.teamPosition || 'FLEX';
            if (!roleStats[role]) roleStats[role] = { wins: 0, total: 0 };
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
        Object.entries(roleStats).forEach(([role, stats]) => {
            if (stats.total >= 3) {
                const wr = stats.wins / stats.total;
                if (wr > bestWinrate) { bestWinrate = wr; bestRole = role; }
            }
        });

        let bestDay = null, bestDayWr = 0;
        const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
        Object.entries(dayStats).forEach(([day, stats]) => {
            if (stats.total >= 2) {
                const wr = stats.wins / stats.total;
                if (wr > bestDayWr) { bestDayWr = wr; bestDay = dayNames[parseInt(day)]; }
            }
        });

        const avgKDA = totalDeaths > 0 ? ((totalKills + totalAssists) / totalDeaths).toFixed(2) : 'Perfect';

        setInsights({
            totalGames: matchData.length,
            wins,
            winrate: Math.round((wins / matchData.length) * 100),
            avgDuration: Math.round((totalDuration / matchData.length) / 60),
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

    const roleNames = { TOP: 'Top', JUNGLE: 'Jungla', MIDDLE: 'Mid', BOTTOM: 'ADC', UTILITY: 'Support', FLEX: 'Flex' };
    const roleIcons = { TOP: '🛡️', JUNGLE: '🌲', MIDDLE: '⚡', BOTTOM: '🏹', UTILITY: '💚', FLEX: '🎯' };

    const StatCard = ({ icon, label, value, subtext, gradient }) => (
        <div className="panel" style={{
            padding: '24px',
            background: 'rgba(30, 32, 40, 0.6)',
            backdropFilter: 'blur(12px)',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.05)',
            textAlign: 'center',
            transition: 'all 0.3s'
        }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
        >
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>{icon}</div>
            <div style={{
                color: '#64748b',
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '8px'
            }}>
                {label}
            </div>
            <div style={{
                fontSize: '32px',
                fontWeight: '800',
                background: gradient,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }}>
                {value}
            </div>
            {subtext && <div style={{ color: '#64748b', fontSize: '12px', marginTop: '4px' }}>{subtext}</div>}
        </div>
    );

    return (
        <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto' }}>
            {/* Premium Header */}
            <div style={{
                marginBottom: '32px',
                textAlign: 'center',
                padding: '40px 24px',
                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))',
                borderRadius: '20px',
                border: '1px solid rgba(59, 130, 246, 0.2)'
            }}>
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>📊</div>
                <h1 style={{
                    fontSize: '32px',
                    fontWeight: '800',
                    color: '#fff',
                    marginBottom: '8px',
                    background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Performance Insights
                </h1>
                <p style={{ color: '#9e9eb1', fontSize: '14px' }}>
                    Análisis profundo de tus últimas 50 partidas ranked
                </p>
            </div>

            {/* Account Selector */}
            <div className="panel" style={{
                padding: '20px',
                marginBottom: '24px',
                background: 'rgba(30, 32, 40, 0.6)',
                backdropFilter: 'blur(12px)',
                borderRadius: '16px'
            }}>
                <select
                    value={selectedAccount?.puuid || ''}
                    onChange={(e) => setSelectedAccount(accounts.find(a => a.puuid === e.target.value))}
                    style={{
                        background: 'rgba(49, 49, 60, 0.8)',
                        color: '#fff',
                        padding: '14px 18px',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.05)',
                        fontSize: '15px',
                        fontWeight: '600',
                        width: '100%',
                        maxWidth: '350px'
                    }}
                >
                    {accounts.map(acc => (
                        <option key={acc.puuid} value={acc.puuid}>{acc.gameName}#{acc.tagLine}</option>
                    ))}
                </select>
            </div>

            {loading && (
                <div style={{ padding: '80px', textAlign: 'center' }}>
                    <LoadingSpinner size="large" text="Analizando partidas..." />
                </div>
            )}

            {!loading && insights && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
                    <StatCard
                        icon="🎯"
                        label="Winrate"
                        value={`${insights.winrate}%`}
                        subtext={`${insights.wins}V / ${insights.totalGames - insights.wins}D`}
                        gradient={insights.winrate >= 50
                            ? 'linear-gradient(135deg, #10b981, #059669)'
                            : 'linear-gradient(135deg, #ef4444, #dc2626)'}
                    />
                    <StatCard
                        icon="⚔️"
                        label="KDA Promedio"
                        value={insights.avgKDA}
                        gradient="linear-gradient(135deg, #f59e0b, #d97706)"
                    />
                    <StatCard
                        icon={roleIcons[insights.bestRole] || '🎮'}
                        label="Mejor Rol"
                        value={roleNames[insights.bestRole] || 'N/A'}
                        subtext={`${insights.bestRoleWr}% winrate`}
                        gradient="linear-gradient(135deg, #8b5cf6, #6366f1)"
                    />
                    <StatCard
                        icon="📅"
                        label="Mejor Día"
                        value={insights.bestDay || 'N/A'}
                        subtext={`${insights.bestDayWr}% winrate`}
                        gradient="linear-gradient(135deg, #3b82f6, #2563eb)"
                    />
                    <StatCard
                        icon="⏱️"
                        label="Duración Prom."
                        value={`${insights.avgDuration}min`}
                        gradient="linear-gradient(135deg, #64748b, #475569)"
                    />
                    <StatCard
                        icon="🔥"
                        label="Racha Victorias"
                        value={insights.maxWinStreak}
                        gradient="linear-gradient(135deg, #10b981, #059669)"
                    />
                    <StatCard
                        icon="💀"
                        label="Racha Derrotas"
                        value={insights.maxLossStreak}
                        gradient="linear-gradient(135deg, #ef4444, #dc2626)"
                    />
                    <StatCard
                        icon="🎮"
                        label="Partidas Analizadas"
                        value={insights.totalGames}
                        gradient="linear-gradient(135deg, #a78bfa, #8b5cf6)"
                    />
                </div>
            )}
        </div>
    );
};

export default PerformanceInsights;
