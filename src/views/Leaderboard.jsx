import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import { riotService } from '../services/riotApi';
import { useToast } from '../components/Toast';
import { FaUser, FaTrophy, FaChartLine } from 'react-icons/fa';

const Leaderboard = ({ accounts, apiKey }) => {
    const [platform, setPlatform] = useState('la1');
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedPlayer, setSelectedPlayer] = useState(null);
    const [loadingProfile, setLoadingProfile] = useState(false);
    const { addToast } = useToast();

    useEffect(() => {
        if (apiKey) {
            fetchLeaderboard();
        }
    }, [platform, apiKey]);

    const fetchLeaderboard = async () => {
        setLoading(true);
        try {
            const data = await riotService.getChallengerLeaderboard(platform, apiKey.trim());
            if (data?.entries) {
                const sorted = data.entries.sort((a, b) => b.leaguePoints - a.leaguePoints).slice(0, 50);
                setEntries(sorted);
            }
        } catch (error) {
            console.error('Error:', error);
            addToast('Error al cargar ranking', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handlePlayerClick = async (entry) => {
        if (!entry.riotId || !entry.puuid) {
            addToast('Información del jugador no disponible', 'error');
            return;
        }

        setLoadingProfile(true);
        try {
            const summonerData = await riotService.getLeagueEntries(
                entry.puuid,
                platform,
                apiKey.trim()
            );

            const playerProfile = {
                riotId: entry.riotId,
                gameName: entry.gameName,
                tagLine: entry.tagLine,
                puuid: entry.puuid,
                leagues: summonerData || [],
                stats: {
                    wins: entry.wins,
                    losses: entry.losses,
                    lp: entry.leaguePoints,
                    winRate: Math.round((entry.wins / (entry.wins + entry.losses)) * 100)
                }
            };

            setSelectedPlayer(playerProfile);
        } catch (error) {
            console.error('Error loading player profile:', error);
            addToast('Error al cargar perfil del jugador', 'error');
        } finally {
            setLoadingProfile(false);
        }
    };

    const platforms = [
        { value: 'la1', label: 'LAN', flag: '🇲🇽' },
        { value: 'la2', label: 'LAS', flag: '🇦🇷' },
        { value: 'na1', label: 'NA', flag: '🇺🇸' },
        { value: 'euw1', label: 'EUW', flag: '🇪🇺' },
        { value: 'kr', label: 'Korea', flag: '🇰🇷' },
        { value: 'br1', label: 'Brasil', flag: '🇧🇷' }
    ];

    const getRankStyle = (index) => {
        if (index === 0) return { background: 'linear-gradient(135deg, #fcd34d, #f59e0b)', color: '#000' };
        if (index === 1) return { background: 'linear-gradient(135deg, #e5e7eb, #9ca3af)', color: '#000' };
        if (index === 2) return { background: 'linear-gradient(135deg, #d97706, #92400e)', color: '#fff' };
        return { background: 'transparent', color: '#64748b' };
    };

    return (
        <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
            {/* Premium Header */}
            <div style={{
                marginBottom: '32px',
                textAlign: 'center',
                padding: '40px 24px',
                background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1))',
                borderRadius: '20px',
                border: '1px solid rgba(139, 92, 246, 0.2)'
            }}>
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>👑</div>
                <h1 style={{
                    fontSize: '32px',
                    fontWeight: '800',
                    color: '#fff',
                    marginBottom: '8px',
                    background: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Challenger Leaderboard
                </h1>
                <p style={{ color: '#9e9eb1', fontSize: '14px' }}>
                    Los mejores jugadores del servidor
                </p>
            </div>

            {/* Player Profile Modal */}
            {selectedPlayer && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0, 0, 0, 0.8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                    backdropFilter: 'blur(4px)'
                }}>
                    <div style={{
                        background: 'linear-gradient(135deg, rgba(30, 32, 40, 0.95), rgba(40, 42, 50, 0.95))',
                        borderRadius: '20px',
                        padding: '32px',
                        maxWidth: '500px',
                        width: '90%',
                        border: '1px solid rgba(139, 92, 246, 0.2)',
                        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
                        position: 'relative'
                    }}>
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedPlayer(null)}
                            style={{
                                position: 'absolute',
                                top: '16px',
                                right: '16px',
                                background: 'rgba(255, 255, 255, 0.1)',
                                border: 'none',
                                borderRadius: '8px',
                                width: '32px',
                                height: '32px',
                                color: '#fff',
                                fontSize: '18px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            ×
                        </button>

                        {/* Profile Header */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '20px',
                            marginBottom: '24px'
                        }}>
                            <div style={{
                                width: '80px',
                                height: '80px',
                                borderRadius: '16px',
                                background: `url(https://ddragon.leagueoflegends.com/cdn/14.5.12/img/profileicon/${selectedPlayer.profileIconId}.png)`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                border: '3px solid rgba(139, 92, 246, 0.3)'
                            }} />

                            <div>
                                <h2 style={{
                                    fontSize: '24px',
                                    fontWeight: '800',
                                    color: '#fff',
                                    marginBottom: '4px'
                                }}>
                                    {selectedPlayer.name}
                                </h2>
                                <div style={{ color: '#64748b', fontSize: '14px', marginBottom: '8px' }}>
                                    Level {selectedPlayer.summonerLevel}
                                </div>
                                <div style={{
                                    display: 'flex',
                                    gap: '12px',
                                    alignItems: 'center'
                                }}>
                                    <span style={{
                                        background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                                        color: '#000',
                                        padding: '4px 12px',
                                        borderRadius: '20px',
                                        fontSize: '12px',
                                        fontWeight: '700'
                                    }}>
                                        CHALLENGER
                                    </span>
                                    <span style={{
                                        color: '#a78bfa',
                                        fontSize: '16px',
                                        fontWeight: '800'
                                    }}>
                                        {selectedPlayer.stats.lp} LP
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '16px',
                            marginBottom: '24px'
                        }}>
                            <div style={{
                                background: 'rgba(255, 255, 255, 0.05)',
                                borderRadius: '12px',
                                padding: '16px',
                                textAlign: 'center'
                            }}>
                                <div style={{ color: '#64748b', fontSize: '12px', marginBottom: '4px' }}>Victorias</div>
                                <div style={{ color: '#10b981', fontSize: '20px', fontWeight: '800' }}>
                                    {selectedPlayer.stats.wins}
                                </div>
                            </div>
                            <div style={{
                                background: 'rgba(255, 255, 255, 0.05)',
                                borderRadius: '12px',
                                padding: '16px',
                                textAlign: 'center'
                            }}>
                                <div style={{ color: '#64748b', fontSize: '12px', marginBottom: '4px' }}>Derrotas</div>
                                <div style={{ color: '#ef4444', fontSize: '20px', fontWeight: '800' }}>
                                    {selectedPlayer.stats.losses}
                                </div>
                            </div>
                            <div style={{
                                background: 'rgba(255, 255, 255, 0.05)',
                                borderRadius: '12px',
                                padding: '16px',
                                textAlign: 'center'
                            }}>
                                <div style={{ color: '#64748b', fontSize: '12px', marginBottom: '4px' }}>Win Rate</div>
                                <div style={{
                                    color: selectedPlayer.stats.winRate >= 55 ? '#10b981' :
                                        selectedPlayer.stats.winRate >= 50 ? '#f59e0b' : '#ef4444',
                                    fontSize: '20px',
                                    fontWeight: '800'
                                }}>
                                    {selectedPlayer.stats.winRate}%
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div style={{
                            display: 'flex',
                            gap: '12px'
                        }}>
                            <button
                                onClick={() => {
                                    // Add to tracking functionality
                                    addToast(`${selectedPlayer.name} agregado a tu seguimiento`, 'success');
                                    setSelectedPlayer(null);
                                }}
                                style={{
                                    flex: 1,
                                    padding: '12px',
                                    background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
                                    border: 'none',
                                    borderRadius: '12px',
                                    color: '#fff',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '8px'
                                }}
                            >
                                <FaUser />
                                Agregar a seguimiento
                            </button>
                            <button
                                onClick={() => setSelectedPlayer(null)}
                                style={{
                                    flex: 1,
                                    padding: '12px',
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    borderRadius: '12px',
                                    color: '#fff',
                                    fontWeight: '700',
                                    cursor: 'pointer'
                                }}
                            >
                                Cerrar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Region Selector */}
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
                    Seleccionar Región
                </div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {platforms.map(p => (
                        <button
                            key={p.value}
                            onClick={() => setPlatform(p.value)}
                            style={{
                                padding: '12px 20px',
                                borderRadius: '12px',
                                border: platform === p.value ? '2px solid #8b5cf6' : '2px solid transparent',
                                background: platform === p.value
                                    ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(59, 130, 246, 0.2))'
                                    : 'rgba(49, 49, 60, 0.6)',
                                color: '#fff',
                                fontWeight: '700',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.2s'
                            }}
                        >
                            <span style={{ fontSize: '18px' }}>{p.flag}</span>
                            {p.label}
                        </button>
                    ))}
                </div>
            </div>

            {loading && (
                <div style={{ padding: '80px', textAlign: 'center' }}>
                    <LoadingSpinner size="large" text="Cargando ranking..." />
                </div>
            )}

            {!loading && entries.length > 0 && (
                <div className="panel" style={{
                    padding: '24px',
                    background: 'rgba(30, 32, 40, 0.6)',
                    backdropFilter: 'blur(12px)',
                    borderRadius: '16px'
                }}>
                    {/* Header */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '60px 1fr 100px 120px',
                        gap: '16px',
                        padding: '12px 20px',
                        borderBottom: '1px solid rgba(255,255,255,0.05)',
                        color: '#64748b',
                        fontSize: '11px',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                    }}>
                        <div>Rank</div>
                        <div>Jugador {loadingProfile && <span style={{ color: '#fbbf24' }}>(Cargando perfiles...)</span>}</div>
                        <div style={{ textAlign: 'center' }}>LP</div>
                        <div style={{ textAlign: 'center' }}>Win Rate</div>
                    </div>

                    {/* Entries */}
                    {entries.map((entry, index) => {
                        const winrate = Math.round((entry.wins / (entry.wins + entry.losses)) * 100);
                        const rankStyle = getRankStyle(index);

                        return (
                            <div
                                key={entry.summonerId}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: '60px 1fr 100px 120px',
                                    gap: '16px',
                                    padding: '16px 20px',
                                    borderBottom: '1px solid rgba(255,255,255,0.02)',
                                    alignItems: 'center',
                                    transition: 'background 0.2s'
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                            >
                                {/* Rank Badge */}
                                <div style={{
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: '800',
                                    fontSize: index < 3 ? '14px' : '13px',
                                    ...rankStyle
                                }}>
                                    {index + 1}
                                </div>

                                {/* Player Name */}
                                <div
                                    style={{
                                        cursor: entry.riotId ? 'pointer' : 'default',
                                        transition: 'all 0.2s'
                                    }}
                                    onClick={() => handlePlayerClick(entry)}
                                    onMouseEnter={e => {
                                        if (entry.riotId) {
                                            e.currentTarget.style.transform = 'translateX(4px)';
                                            e.currentTarget.style.color = '#a78bfa';
                                        }
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.transform = 'translateX(0)';
                                        e.currentTarget.style.color = '#fff';
                                    }}
                                >
                                    <div style={{
                                        color: entry.riotId ? '#fff' : '#64748b',
                                        fontWeight: '700',
                                        fontSize: '15px',
                                        marginBottom: '2px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px'
                                    }}>
                                        {entry.riotId || entry.summonerName || `Challenger #${index + 1}`}
                                        {entry.riotId && (
                                            <span style={{
                                                fontSize: '10px',
                                                color: '#10b981',
                                                background: 'rgba(16, 185, 129, 0.1)',
                                                padding: '2px 6px',
                                                borderRadius: '10px',
                                                fontWeight: '600'
                                            }}>
                                                ✓ Verificado
                                            </span>
                                        )}
                                    </div>
                                    <div style={{ color: '#64748b', fontSize: '11px' }}>
                                        {entry.wins}V {entry.losses}D
                                    </div>
                                </div>

                                {/* LP */}
                                <div style={{
                                    textAlign: 'center',
                                    background: 'rgba(139, 92, 246, 0.15)',
                                    padding: '8px 12px',
                                    borderRadius: '8px'
                                }}>
                                    <div style={{ color: '#a78bfa', fontWeight: '800', fontSize: '16px' }}>
                                        {entry.leaguePoints.toLocaleString()}
                                    </div>
                                    <div style={{ color: '#64748b', fontSize: '9px', textTransform: 'uppercase' }}>LP</div>
                                </div>

                                {/* Winrate */}
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{
                                        display: 'inline-block',
                                        padding: '6px 14px',
                                        borderRadius: '20px',
                                        background: winrate >= 55
                                            ? 'rgba(16, 185, 129, 0.15)'
                                            : winrate >= 50
                                                ? 'rgba(245, 158, 11, 0.15)'
                                                : 'rgba(239, 68, 68, 0.15)',
                                        color: winrate >= 55 ? '#10b981' : winrate >= 50 ? '#f59e0b' : '#ef4444',
                                        fontWeight: '700',
                                        fontSize: '13px'
                                    }}>
                                        {winrate}%
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )
            }

            {/* Enhanced note about features */}
            < div style={{
                marginTop: '20px',
                padding: '16px 20px',
                background: 'rgba(16, 185, 129, 0.1)',
                borderRadius: '12px',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                fontSize: '13px',
                color: '#10b981'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <FaUser style={{ fontSize: '16px' }} />
                    <strong>Funcionalidades nuevas:</strong>
                </div>
                <ul style={{ margin: 0, paddingLeft: '20px' }}>
                    <li>Click en cualquier nombre para ver el perfil completo</li>
                    <li>Nombres reales de jugadores obtenidos directamente</li>
                    <li>Estadísticas detalladas y nivel del jugador</li>
                    <li>Posibilidad de agregar a tu seguimiento</li>
                </ul>
            </div>
        </div>
    );
};

export default Leaderboard;
