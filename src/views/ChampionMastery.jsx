import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import { riotService } from '../services/riotApi';
import { useToast } from '../components/Toast';

const ChampionMastery = ({ accounts, apiKey }) => {
    const [selectedAccount, setSelectedAccount] = useState(null);
    const [masteries, setMasteries] = useState([]);
    const [loading, setLoading] = useState(false);
    const { addToast } = useToast();

    useEffect(() => {
        if (accounts?.length > 0 && !selectedAccount) {
            setSelectedAccount(accounts[0]);
        }
    }, [accounts]);

    useEffect(() => {
        if (selectedAccount && apiKey) {
            fetchMasteries();
        }
    }, [selectedAccount]);

    const fetchMasteries = async () => {
        setLoading(true);
        try {
            const data = await riotService.getChampionMasteries(
                selectedAccount.puuid,
                selectedAccount.platform,
                apiKey.trim(),
                15
            );
            setMasteries(data || []);
        } catch (error) {
            console.error('Error fetching masteries:', error);
            addToast('Error al cargar maestrías', 'error');
        } finally {
            setLoading(false);
        }
    };

    const formatPoints = (points) => {
        if (points >= 1000000) return `${(points / 1000000).toFixed(1)}M`;
        if (points >= 1000) return `${Math.floor(points / 1000)}K`;
        return points;
    };

    const getMasteryGradient = (level) => {
        const gradients = {
            7: 'linear-gradient(135deg, #10b981, #059669)',
            6: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
            5: 'linear-gradient(135deg, #ef4444, #dc2626)',
            4: 'linear-gradient(135deg, #f59e0b, #d97706)',
            3: 'linear-gradient(135deg, #3b82f6, #2563eb)',
            2: 'linear-gradient(135deg, #64748b, #475569)',
            1: 'linear-gradient(135deg, #475569, #334155)'
        };
        return gradients[level] || gradients[1];
    };

    return (
        <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
            {/* Premium Header */}
            <div style={{
                marginBottom: '32px',
                textAlign: 'center',
                padding: '40px 24px',
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(234, 88, 12, 0.1))',
                borderRadius: '20px',
                border: '1px solid rgba(245, 158, 11, 0.2)'
            }}>
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>🏅</div>
                <h1 style={{
                    fontSize: '32px',
                    fontWeight: '800',
                    color: '#fff',
                    marginBottom: '8px',
                    background: 'linear-gradient(135deg, #fcd34d, #f59e0b)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Champion Mastery
                </h1>
                <p style={{ color: '#9e9eb1', fontSize: '14px' }}>
                    Tus campeones más dominados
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
                <div style={{
                    fontSize: '11px',
                    color: '#64748b',
                    marginBottom: '12px',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    fontWeight: '700'
                }}>
                    Cuenta
                </div>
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
                        maxWidth: '350px',
                        cursor: 'pointer'
                    }}
                >
                    {accounts.map(acc => (
                        <option key={acc.puuid} value={acc.puuid}>
                            {acc.gameName}#{acc.tagLine}
                        </option>
                    ))}
                </select>
            </div>

            {loading && (
                <div style={{ padding: '80px', textAlign: 'center' }}>
                    <LoadingSpinner size="large" text="Cargando maestrías..." />
                </div>
            )}

            {/* Mastery Grid */}
            {!loading && masteries.length > 0 && (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '16px'
                }}>
                    {masteries.map((mastery, index) => (
                        <div
                            key={mastery.championId}
                            className="panel"
                            style={{
                                padding: '0',
                                overflow: 'hidden',
                                background: 'rgba(30, 32, 40, 0.6)',
                                backdropFilter: 'blur(12px)',
                                borderRadius: '16px',
                                border: '1px solid rgba(255,255,255,0.05)',
                                transition: 'all 0.3s'
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.4)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            {/* Top gradient bar */}
                            <div style={{
                                height: '4px',
                                background: getMasteryGradient(mastery.championLevel)
                            }} />

                            <div style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                                {/* Champion Icon with Mastery Badge */}
                                <div style={{ position: 'relative' }}>
                                    <img
                                        src={`https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/${mastery.championId}.png`}
                                        alt="Champion"
                                        style={{
                                            width: '70px',
                                            height: '70px',
                                            borderRadius: '16px',
                                            border: '3px solid rgba(255,255,255,0.1)'
                                        }}
                                        loading="lazy"
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        bottom: '-8px',
                                        right: '-8px',
                                        width: '32px',
                                        height: '32px',
                                        borderRadius: '10px',
                                        background: getMasteryGradient(mastery.championLevel),
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: '800',
                                        fontSize: '14px',
                                        color: '#fff',
                                        border: '3px solid #1a1b21',
                                        boxShadow: '0 4px 8px rgba(0,0,0,0.3)'
                                    }}>
                                        {mastery.championLevel}
                                    </div>
                                </div>

                                {/* Info */}
                                <div style={{ flex: 1 }}>
                                    <div style={{
                                        color: '#64748b',
                                        fontSize: '11px',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        marginBottom: '4px'
                                    }}>
                                        #{index + 1} más jugado
                                    </div>
                                    <div style={{
                                        fontSize: '28px',
                                        fontWeight: '800',
                                        background: getMasteryGradient(mastery.championLevel),
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent'
                                    }}>
                                        {formatPoints(mastery.championPoints)}
                                    </div>
                                    <div style={{ color: '#64748b', fontSize: '12px' }}>
                                        puntos de maestría
                                    </div>
                                </div>

                                {/* Chest indicator */}
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '12px',
                                    background: mastery.chestGranted
                                        ? 'rgba(16, 185, 129, 0.15)'
                                        : 'rgba(100, 116, 139, 0.15)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '20px'
                                }}>
                                    {mastery.chestGranted ? '📦' : '🔒'}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!loading && masteries.length === 0 && (
                <div className="panel" style={{ padding: '80px', textAlign: 'center' }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px', opacity: 0.3 }}>🏅</div>
                    <div style={{ color: '#9e9eb1' }}>No hay datos de maestría</div>
                </div>
            )}
        </div>
    );
};

export default ChampionMastery;
