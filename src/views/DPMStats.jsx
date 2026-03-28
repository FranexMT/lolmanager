import React, { useState, useEffect } from 'react';
import { riotService } from '../services/riotApi';
import { calculateDPM } from '../services/analytics';
import DPMChart from '../components/charts/DPMChart';
import CircularWinrateChart from '../components/charts/CircularWinrateChart';
import StatsCard from '../components/StatsCard';
import LoadingSpinner from '../components/LoadingSpinner';
import LiteMatchRow from '../components/LiteMatchRow';
import RoleFilter from '../components/RoleFilter';
import { useToast } from '../components/Toast';
import { chartColors } from '../components/charts/chartTheme';

const DPMStats = ({ accounts, apiKey }) => {
    const [selectedAccount, setSelectedAccount] = useState(null);
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(false);
    const [dpmData, setDpmData] = useState(null);
    const [matchCount, setMatchCount] = useState(20);
    const [selectedRole, setSelectedRole] = useState('ALL');
    const [visibleCount, setVisibleCount] = useState(10);
    const { addToast } = useToast();

    // Auto-select first account if available
    useEffect(() => {
        if (accounts && accounts.length > 0 && !selectedAccount) {
            setSelectedAccount(accounts[0]);
        }
    }, [accounts]);

    // Fetch matches when account or count changes
    useEffect(() => {
        if (selectedAccount) {
            fetchMatches();
        }
    }, [selectedAccount, matchCount]);

    const fetchMatches = async () => {
        if (!selectedAccount) return;

        setLoading(true);
        try {
            const sanitizedKey = apiKey.trim();

            const matchIds = await riotService.getMatches(
                selectedAccount.puuid,
                selectedAccount.platform,
                matchCount,
                sanitizedKey,
                420
            );

            if (!matchIds || matchIds.length === 0) {
                addToast('No se encontraron partidas rankeadas', 'warning');
                setMatches([]);
                setDpmData(null);
                setLoading(false);
                return;
            }

            // Parallel fetching in chunks to avoid rate limits
            const chunkSize = 5;
            const matchDetails = [];

            for (let i = 0; i < matchIds.length; i += chunkSize) {
                const chunk = matchIds.slice(i, i + chunkSize);
                const results = await Promise.all(
                    chunk.map(id => riotService.getMatch(id, selectedAccount.platform, sanitizedKey))
                );
                matchDetails.push(...results.filter(Boolean));
                // Small sleep between chunks if not finished
                if (i + chunkSize < matchIds.length) {
                    await new Promise(resolve => setTimeout(resolve, 500));
                }
            }

            // LIGHT ENRICHMENT: Only calculate essential stats for player
            const enrichedMatches = matchDetails.map(match => {
                const p = match.info.participants.find(p => p.puuid === selectedAccount.puuid);
                if (!p) return match;

                const gameDurationMinutes = match.info.gameDuration / 60;
                const dpm = Math.round(p.totalDamageDealtToChampions / gameDurationMinutes);
                const cs = p.totalMinionsKilled + p.neutralMinionsKilled;

                return {
                    ...match,
                    simpleStats: {
                        dpm,
                        cs,
                        kda: p.deaths === 0 ? 'Perfect' : ((p.kills + p.assists) / p.deaths).toFixed(1),
                        gold: Math.round(p.goldEarned / 1000),
                        win: p.win,
                        champion: p.championName,
                        role: p.teamPosition || 'FLEX'
                    }
                };
            });

            setMatches(enrichedMatches);

            // Calculate overall DPM stats
            const dpm = calculateDPM(enrichedMatches, selectedAccount.puuid);
            setDpmData(dpm);

        } catch (error) {
            console.error('Error fetching matches:', error);
            addToast('Error al cargar partidas', 'error');
        } finally {
            setLoading(false);
        }
    };

    // Memoize damage type distribution
    const damageTypeStats = React.useMemo(() => {
        if (!dpmData || !dpmData.data) return null;

        const totals = {
            physical: 0,
            magic: 0,
            true: 0
        };

        dpmData.data.forEach(match => {
            totals.physical += match.physicalDamage;
            totals.magic += match.magicDamage;
            totals.true += match.trueDamage;
        });

        const total = totals.physical + totals.magic + totals.true;
        if (total === 0) return null;

        return {
            physical: {
                value: totals.physical,
                percentage: Math.round((totals.physical / total) * 100)
            },
            magic: {
                value: totals.magic,
                percentage: Math.round((totals.magic / total) * 100)
            },
            true: {
                value: totals.true,
                percentage: Math.round((totals.true / total) * 100)
            }
        };
    }, [dpmData]);

    // Filter matches by role (memoized)
    const filteredMatches = React.useMemo(() => {
        const filtered = selectedRole === 'ALL'
            ? matches
            : matches.filter(match => {
                const participant = match.info?.participants?.find(p => p.puuid === selectedAccount.puuid);
                const role = participant?.teamPosition || participant?.individualPosition;
                return role === selectedRole;
            });
        return filtered;
    }, [matches, selectedRole, selectedAccount?.puuid]);

    // Visible matches for pagination
    const visibleMatches = React.useMemo(() => {
        return filteredMatches.slice(0, visibleCount);
    }, [filteredMatches, visibleCount]);

    return (
        <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{ marginBottom: '24px' }}>
                <h1 style={{
                    fontSize: '28px',
                    fontWeight: '800',
                    color: '#fff',
                    marginBottom: '8px',
                    letterSpacing: '-0.5px'
                }}>
                    ⚔️ Estadísticas de DPM
                </h1>
                <p style={{ color: '#9e9eb1', fontSize: '14px' }}>
                    Daño por minuto - Analiza tu efectividad en combate
                </p>
            </div>

            {/* Account Selector */}
            <div className="panel" style={{ padding: '20px', marginBottom: '24px' }}>
                <label style={{
                    display: 'block',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#9e9eb1',
                    marginBottom: '12px',
                    textTransform: 'uppercase'
                }}>
                    Seleccionar Cuenta
                </label>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <select
                        value={selectedAccount?.puuid || ''}
                        onChange={(e) => {
                            const account = accounts.find(a => a.puuid === e.target.value);
                            setSelectedAccount(account);
                        }}
                        style={{
                            background: '#31313c',
                            color: '#fff',
                            padding: '12px 16px',
                            borderRadius: '8px',
                            border: '1px solid #31313c',
                            fontSize: '14px',
                            flex: 1,
                            minWidth: '200px',
                            cursor: 'pointer'
                        }}
                    >
                        {accounts.map(acc => (
                            <option key={acc.puuid} value={acc.puuid}>
                                {acc.gameName}#{acc.tagLine}
                            </option>
                        ))}
                    </select>

                    <select
                        value={matchCount}
                        onChange={(e) => setMatchCount(parseInt(e.target.value))}
                        style={{
                            background: '#31313c',
                            color: '#fff',
                            padding: '12px 16px',
                            borderRadius: '8px',
                            border: '1px solid #31313c',
                            fontSize: '14px',
                            cursor: 'pointer'
                        }}
                    >
                        <option value={10}>Últimas 10 partidas</option>
                        <option value={20}>Últimas 20 partidas</option>
                        <option value={50}>Últimas 50 partidas</option>
                    </select>

                    <button
                        onClick={fetchMatches}
                        disabled={loading}
                        style={{
                            background: chartColors.primary,
                            color: '#fff',
                            padding: '12px 24px',
                            borderRadius: '8px',
                            fontWeight: '600',
                            fontSize: '14px',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            opacity: loading ? 0.6 : 1
                        }}
                    >
                        {loading ? 'Cargando...' : '↻ Actualizar'}
                    </button>
                </div>
            </div>

            {/* Loading State */}
            {loading && (
                <div style={{
                    padding: '60px 20px',
                    textAlign: 'center'
                }}>
                    <LoadingSpinner size="large" text="Cargando partidas..." />
                </div>
            )}

            {/* Content */}
            {!loading && dpmData && (
                <>
                    {/* Stats Layout Grid */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'minmax(300px, 1fr) 2fr',
                        gap: '24px',
                        marginBottom: '24px'
                    }}>
                        {/* Left Column: Essential Performance */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            <div className="panel" style={{
                                padding: '32px 24px',
                                textAlign: 'center',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flex: 1
                            }}>
                                <h3 style={{
                                    fontSize: '12px',
                                    fontWeight: '800',
                                    color: '#94a3b8',
                                    marginBottom: '24px',
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px'
                                }}>
                                    Rendimiento General
                                </h3>
                                <CircularWinrateChart
                                    wins={dpmData.data.filter(m => m.win).length}
                                    losses={dpmData.data.filter(m => !m.win).length}
                                    size={200}
                                />
                            </div>

                            <div className="panel" style={{ padding: '24px' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ color: '#94a3b8', fontSize: '13px', fontWeight: '600' }}>DPM Promedio</span>
                                        <span style={{ color: '#fff', fontSize: '20px', fontWeight: '900', fontFamily: '"Roboto Mono", monospace' }}>{dpmData.average}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ color: '#94a3b8', fontSize: '13px', fontWeight: '600' }}>Récord Máximo</span>
                                        <span style={{ color: '#f59e0b', fontSize: '20px', fontWeight: '900', fontFamily: '"Roboto Mono", monospace' }}>{dpmData.max}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ color: '#94a3b8', fontSize: '13px', fontWeight: '600' }}>Consistencia</span>
                                        <span style={{ color: '#3b82f6', fontSize: '20px', fontWeight: '900', fontFamily: '"Roboto Mono", monospace' }}>{dpmData.min}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: DPM Evolution */}
                        <div className="panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '24px'
                            }}>
                                <h3 style={{
                                    fontSize: '14px',
                                    fontWeight: '800',
                                    color: '#fff',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.5px'
                                }}>
                                    Evolución de DPM
                                </h3>
                                <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>
                                    Últimas {matches.length} partidas
                                </div>
                            </div>
                            <div style={{ flex: 1, minHeight: '350px' }}>
                                <DPMChart data={dpmData.data} height={350} />
                            </div>
                        </div>
                    </div>

                    {/* Damage Type Distribution */}
                    {damageTypeStats && (
                        <div className="panel" style={{ padding: '24px', marginBottom: '24px' }}>
                            <h3 style={{
                                fontSize: '14px',
                                fontWeight: '800',
                                color: '#fff',
                                marginBottom: '20px',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px'
                            }}>
                                Composición de Daño
                            </h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
                                {[
                                    { label: 'Físico', stat: damageTypeStats.physical, color: '#f97316', bg: 'rgba(249, 115, 22, 0.1)' },
                                    { label: 'Mágico', stat: damageTypeStats.magic, color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' },
                                    { label: 'Verdadero', stat: damageTypeStats.true, color: '#e2e8f0', bg: 'rgba(226, 232, 240, 0.1)' }
                                ].map((item, idx) => (
                                    <div key={idx} style={{ position: 'relative' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '10px' }}>
                                            <span style={{ fontSize: '13px', fontWeight: '700', color: '#94a3b8' }}>{item.label}</span>
                                            <span style={{ fontSize: '18px', fontWeight: '900', color: '#fff' }}>{item.stat.percentage}<span style={{ fontSize: '12px', opacity: 0.5 }}>%</span></span>
                                        </div>
                                        <div style={{
                                            width: '100%',
                                            height: '8px',
                                            background: 'rgba(255, 255, 255, 0.03)',
                                            borderRadius: '10px',
                                            overflow: 'hidden',
                                            border: '1px solid rgba(255, 255, 255, 0.05)'
                                        }}>
                                            <div style={{
                                                width: `${item.stat.percentage}%`,
                                                height: '100%',
                                                background: `linear-gradient(90deg, ${item.color}80, ${item.color})`,
                                                borderRadius: '10px',
                                                boxShadow: `0 0 12px ${item.color}40`,
                                                transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)'
                                            }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Role Filter */}
                    <div className="panel" style={{ padding: '20px 24px 10px', marginBottom: '24px' }}>
                        <h3 style={{
                            fontSize: '14px',
                            fontWeight: '700',
                            color: '#8b949e',
                            marginBottom: '8px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px'
                        }}>
                            Filtrar por Rol
                        </h3>
                        <RoleFilter
                            matches={matches}
                            selectedRole={selectedRole}
                            onRoleChange={setSelectedRole}
                            puuid={selectedAccount.puuid}
                        />
                    </div>

                    {/* Match List */}
                    <div className="panel" style={{ padding: '24px' }}>
                        <h3 style={{
                            fontSize: '16px',
                            fontWeight: '700',
                            color: '#fff',
                            marginBottom: '20px'
                        }}>
                            Detalles por Partida ({filteredMatches.length})
                        </h3>
                        <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                            {filteredMatches.map((match) => (
                                <LiteMatchRow
                                    key={match.metadata.matchId}
                                    simpleStats={match.simpleStats}
                                />
                            ))}
                        </div>
                    </div>
                </>
            )}

            {/* Empty State */}
            {!loading && !dpmData && (
                <div className="panel" style={{
                    padding: '60px 20px',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px', opacity: 0.3 }}>⚔️</div>
                    <div style={{ color: '#9e9eb1', fontSize: '16px', marginBottom: '8px' }}>
                        No hay datos disponibles
                    </div>
                    <div style={{ color: '#9e9eb1', fontSize: '14px' }}>
                        Selecciona una cuenta y presiona actualizar
                    </div>
                </div>
            )}
        </div>
    );
};

export default DPMStats;
