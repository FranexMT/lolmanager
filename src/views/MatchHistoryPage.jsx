import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import { riotService } from '../services/riotApi';
import { useToast } from '../components/Toast';
import { format } from 'date-fns';

const MatchHistoryPage = ({ accounts, apiKey }) => {
    const [selectedAccount, setSelectedAccount] = useState(null);
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filter, setFilter] = useState('ALL');
    const { addToast } = useToast();

    useEffect(() => {
        if (accounts?.length > 0 && !selectedAccount) {
            setSelectedAccount(accounts[0]);
        }
    }, [accounts]);

    useEffect(() => {
        if (selectedAccount && apiKey) {
            fetchMatches();
        }
    }, [selectedAccount]);

    const fetchMatches = async () => {
        setLoading(true);
        try {
            const ids = await riotService.getMatches(
                selectedAccount.puuid,
                selectedAccount.platform,
                30,
                apiKey.trim()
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
            setMatches(details);
        } catch (error) {
            console.error('Error:', error);
            addToast('Error al cargar historial', 'error');
        } finally {
            setLoading(false);
        }
    };

    const getQueueName = (queueId) => {
        const queues = {
            420: 'Ranked Solo',
            440: 'Ranked Flex',
            450: 'ARAM',
            400: 'Normal Draft',
            430: 'Normal Blind'
        };
        return queues[queueId] || 'Otro';
    };

    const filteredMatches = matches.filter(match => {
        const p = match.info?.participants?.find(p => p.puuid === selectedAccount?.puuid);
        if (!p) return false;
        if (filter === 'WIN') return p.win;
        if (filter === 'LOSS') return !p.win;
        return true;
    });

    const filterButtons = [
        { key: 'ALL', label: 'Todas', icon: '📋' },
        { key: 'WIN', label: 'Victorias', icon: '✅' },
        { key: 'LOSS', label: 'Derrotas', icon: '❌' }
    ];

    return (
        <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
            {/* Premium Header */}
            <div style={{
                marginBottom: '32px',
                textAlign: 'center',
                padding: '40px 24px',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(59, 130, 246, 0.1))',
                borderRadius: '20px',
                border: '1px solid rgba(16, 185, 129, 0.2)'
            }}>
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>📜</div>
                <h1 style={{
                    fontSize: '32px',
                    fontWeight: '800',
                    color: '#fff',
                    marginBottom: '8px',
                    background: 'linear-gradient(135deg, #10b981, #3b82f6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Match History
                </h1>
                <p style={{ color: '#9e9eb1', fontSize: '14px' }}>
                    Historial completo de partidas
                </p>
            </div>

            {/* Controls */}
            <div className="panel" style={{
                padding: '20px',
                marginBottom: '24px',
                background: 'rgba(30, 32, 40, 0.6)',
                backdropFilter: 'blur(12px)',
                borderRadius: '16px',
                display: 'flex',
                gap: '16px',
                flexWrap: 'wrap',
                alignItems: 'center'
            }}>
                <select
                    value={selectedAccount?.puuid || ''}
                    onChange={(e) => setSelectedAccount(accounts.find(a => a.puuid === e.target.value))}
                    style={{
                        background: 'rgba(49, 49, 60, 0.8)',
                        color: '#fff',
                        padding: '12px 16px',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.05)',
                        fontSize: '14px',
                        fontWeight: '600',
                        minWidth: '200px'
                    }}
                >
                    {accounts.map(acc => (
                        <option key={acc.puuid} value={acc.puuid}>{acc.gameName}#{acc.tagLine}</option>
                    ))}
                </select>

                <div style={{ display: 'flex', gap: '8px', marginLeft: 'auto' }}>
                    {filterButtons.map(f => (
                        <button
                            key={f.key}
                            onClick={() => setFilter(f.key)}
                            style={{
                                padding: '10px 18px',
                                borderRadius: '10px',
                                border: filter === f.key ? '2px solid #8b5cf6' : '2px solid transparent',
                                background: filter === f.key
                                    ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(59, 130, 246, 0.2))'
                                    : 'rgba(49, 49, 60, 0.6)',
                                color: '#fff',
                                fontWeight: '600',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                fontSize: '13px'
                            }}
                        >
                            <span>{f.icon}</span> {f.label}
                        </button>
                    ))}
                </div>
            </div>

            {loading && (
                <div style={{ padding: '80px', textAlign: 'center' }}>
                    <LoadingSpinner size="large" text="Cargando historial..." />
                </div>
            )}

            {!loading && (
                <div className="panel" style={{
                    padding: '20px',
                    background: 'rgba(30, 32, 40, 0.6)',
                    backdropFilter: 'blur(12px)',
                    borderRadius: '16px'
                }}>
                    <div style={{
                        fontSize: '12px',
                        color: '#64748b',
                        marginBottom: '16px',
                        padding: '0 8px'
                    }}>
                        Mostrando {filteredMatches.length} partidas
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {filteredMatches.map(match => {
                            const p = match.info.participants.find(p => p.puuid === selectedAccount.puuid);
                            if (!p) return null;

                            const kda = p.deaths === 0 ? 'Perfect' : ((p.kills + p.assists) / p.deaths).toFixed(1);
                            const cs = p.totalMinionsKilled + p.neutralMinionsKilled;

                            return (
                                <div
                                    key={match.metadata.matchId}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '16px',
                                        padding: '16px 18px',
                                        background: p.win ? 'rgba(16,185,129,0.06)' : 'rgba(239,68,68,0.06)',
                                        borderLeft: `4px solid ${p.win ? '#10b981' : '#ef4444'}`,
                                        borderRadius: '12px',
                                        transition: 'all 0.2s'
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.background = p.win ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)'}
                                    onMouseLeave={e => e.currentTarget.style.background = p.win ? 'rgba(16,185,129,0.06)' : 'rgba(239,68,68,0.06)'}
                                >
                                    <img
                                        src={`https://ddragon.leagueoflegends.com/cdn/14.1.1/img/champion/${p.championName}.png`}
                                        alt={p.championName}
                                        style={{ width: '52px', height: '52px', borderRadius: '12px' }}
                                        loading="lazy"
                                    />
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ color: '#fff', fontWeight: '700', fontSize: '15px' }}>{p.championName}</div>
                                        <div style={{ color: '#64748b', fontSize: '12px', marginTop: '2px' }}>
                                            {getQueueName(match.info.queueId)} • {format(new Date(match.info.gameEndTimestamp), 'dd/MM HH:mm')}
                                        </div>
                                    </div>

                                    {/* KDA */}
                                    <div style={{ textAlign: 'center', minWidth: '80px' }}>
                                        <div style={{ color: '#fff', fontWeight: '700', fontSize: '14px' }}>
                                            {p.kills}/{p.deaths}/{p.assists}
                                        </div>
                                        <div style={{ color: '#94a3b8', fontSize: '11px' }}>{kda} KDA</div>
                                    </div>

                                    {/* CS */}
                                    <div style={{
                                        textAlign: 'center',
                                        minWidth: '60px',
                                        color: '#f59e0b',
                                        fontWeight: '600',
                                        fontSize: '13px'
                                    }}>
                                        {cs} CS
                                    </div>

                                    {/* Duration */}
                                    <div style={{
                                        textAlign: 'center',
                                        minWidth: '50px',
                                        color: '#64748b',
                                        fontSize: '12px'
                                    }}>
                                        {Math.floor(match.info.gameDuration / 60)}m
                                    </div>

                                    {/* Result */}
                                    <div style={{
                                        padding: '8px 16px',
                                        borderRadius: '8px',
                                        background: p.win ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
                                        color: p.win ? '#10b981' : '#ef4444',
                                        fontWeight: '700',
                                        fontSize: '12px',
                                        minWidth: '80px',
                                        textAlign: 'center'
                                    }}>
                                        {p.win ? 'VICTORIA' : 'DERROTA'}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MatchHistoryPage;
