import React, { useState } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import { riotService } from '../services/riotApi';
import { useToast } from '../components/Toast';

const LiveGame = ({ accounts, apiKey }) => {
    const [selectedAccount, setSelectedAccount] = useState(null);
    const [liveGame, setLiveGame] = useState(null);
    const [loading, setLoading] = useState(false);
    const [notInGame, setNotInGame] = useState(false);
    const { addToast } = useToast();

    const checkLiveGame = async () => {
        if (!selectedAccount) return;

        setLoading(true);
        setNotInGame(false);
        try {
            const data = await riotService.getLiveGame(
                selectedAccount.puuid,
                selectedAccount.platform,
                apiKey.trim()
            );

            if (data && data.participants) {
                setLiveGame(data);
            } else {
                setNotInGame(true);
                setLiveGame(null);
            }
        } catch (error) {
            if (error.message?.includes('404') || error.response?.status === 404) {
                setNotInGame(true);
                setLiveGame(null);
            } else {
                addToast('Error al buscar partida', 'error');
            }
        } finally {
            setLoading(false);
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const getQueueName = (queueId) => {
        const queues = { 420: 'Ranked Solo/Duo', 440: 'Ranked Flex', 450: 'ARAM', 400: 'Normal Draft', 430: 'Normal Blind' };
        return queues[queueId] || 'Partida Personalizada';
    };

    return (
        <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto' }}>
            {/* Premium Header */}
            <div style={{
                marginBottom: '32px',
                textAlign: 'center',
                padding: '40px 24px',
                background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(234, 88, 12, 0.1))',
                borderRadius: '20px',
                border: '1px solid rgba(239, 68, 68, 0.2)'
            }}>
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>🎯</div>
                <h1 style={{
                    fontSize: '32px',
                    fontWeight: '800',
                    color: '#fff',
                    marginBottom: '8px',
                    background: 'linear-gradient(135deg, #ef4444, #f59e0b)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Live Game
                </h1>
                <p style={{ color: '#9e9eb1', fontSize: '14px' }}>
                    Busca y analiza partidas en curso
                </p>
            </div>

            {/* Search Controls */}
            <div className="panel" style={{
                padding: '24px',
                marginBottom: '24px',
                background: 'rgba(30, 32, 40, 0.6)',
                backdropFilter: 'blur(12px)',
                borderRadius: '16px',
                display: 'flex',
                gap: '16px',
                alignItems: 'flex-end',
                flexWrap: 'wrap'
            }}>
                <div style={{ flex: 1, minWidth: '250px' }}>
                    <div style={{
                        fontSize: '11px',
                        color: '#64748b',
                        marginBottom: '10px',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        fontWeight: '700'
                    }}>
                        Seleccionar Cuenta
                    </div>
                    <select
                        value={selectedAccount?.puuid || ''}
                        onChange={(e) => {
                            setSelectedAccount(accounts.find(a => a.puuid === e.target.value));
                            setLiveGame(null);
                            setNotInGame(false);
                        }}
                        style={{
                            background: 'rgba(49, 49, 60, 0.8)',
                            color: '#fff',
                            padding: '14px 18px',
                            borderRadius: '12px',
                            border: '1px solid rgba(255,255,255,0.05)',
                            fontSize: '15px',
                            fontWeight: '600',
                            width: '100%'
                        }}
                    >
                        <option value="">-- Seleccionar --</option>
                        {accounts.map(acc => (
                            <option key={acc.puuid} value={acc.puuid}>{acc.gameName}#{acc.tagLine}</option>
                        ))}
                    </select>
                </div>

                <button
                    onClick={checkLiveGame}
                    disabled={!selectedAccount || loading}
                    style={{
                        padding: '14px 28px',
                        borderRadius: '12px',
                        border: 'none',
                        background: selectedAccount && !loading
                            ? 'linear-gradient(135deg, #8b5cf6, #6366f1)'
                            : 'rgba(100, 116, 139, 0.3)',
                        color: '#fff',
                        fontWeight: '700',
                        fontSize: '14px',
                        cursor: selectedAccount && !loading ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'all 0.2s'
                    }}
                >
                    {loading ? '⏳ Buscando...' : '🔍 Buscar Partida'}
                </button>
            </div>

            {loading && (
                <div style={{ padding: '80px', textAlign: 'center' }}>
                    <LoadingSpinner size="large" text="Buscando partida en curso..." />
                </div>
            )}

            {notInGame && !loading && (
                <div className="panel" style={{
                    padding: '80px 40px',
                    textAlign: 'center',
                    background: 'rgba(30, 32, 40, 0.6)',
                    backdropFilter: 'blur(12px)',
                    borderRadius: '20px'
                }}>
                    <div style={{ fontSize: '64px', marginBottom: '20px' }}>😴</div>
                    <div style={{ color: '#fff', fontSize: '22px', fontWeight: '700', marginBottom: '8px' }}>
                        No hay partida en curso
                    </div>
                    <div style={{ color: '#9e9eb1', fontSize: '14px' }}>
                        El jugador no está en una partida actualmente
                    </div>
                </div>
            )}

            {liveGame && !loading && (
                <div>
                    {/* Game Info Banner */}
                    <div className="panel" style={{
                        padding: '24px',
                        marginBottom: '20px',
                        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(59, 130, 246, 0.1))',
                        backdropFilter: 'blur(12px)',
                        borderRadius: '16px',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '16px'
                    }}>
                        <div>
                            <div style={{ color: '#fff', fontSize: '20px', fontWeight: '800' }}>
                                {getQueueName(liveGame.gameQueueConfigId)}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '13px', marginTop: '4px' }}>
                                ⏱️ Tiempo de juego: {formatTime(liveGame.gameLength)}
                            </div>
                        </div>
                        <div style={{
                            background: 'rgba(239, 68, 68, 0.2)',
                            color: '#ef4444',
                            padding: '10px 20px',
                            borderRadius: '12px',
                            fontWeight: '800',
                            fontSize: '14px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            animation: 'pulse 2s infinite'
                        }}>
                            <span style={{
                                width: '8px',
                                height: '8px',
                                background: '#ef4444',
                                borderRadius: '50%',
                                animation: 'pulse 1s infinite'
                            }} />
                            EN VIVO
                        </div>
                    </div>

                    {/* Teams Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        {[100, 200].map(teamId => (
                            <div key={teamId} className="panel" style={{
                                padding: '24px',
                                background: 'rgba(30, 32, 40, 0.6)',
                                backdropFilter: 'blur(12px)',
                                borderRadius: '16px',
                                borderTop: `4px solid ${teamId === 100 ? '#3b82f6' : '#ef4444'}`
                            }}>
                                <div style={{
                                    color: teamId === 100 ? '#60a5fa' : '#f87171',
                                    fontWeight: '800',
                                    marginBottom: '20px',
                                    fontSize: '14px',
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px'
                                }}>
                                    {teamId === 100 ? '🔵 Equipo Azul' : '🔴 Equipo Rojo'}
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {liveGame.participants
                                        .filter(p => p.teamId === teamId)
                                        .map(p => (
                                            <div key={p.puuid || p.summonerId} style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '14px',
                                                padding: '12px 14px',
                                                background: p.puuid === selectedAccount?.puuid
                                                    ? 'rgba(139, 92, 246, 0.2)'
                                                    : 'rgba(255,255,255,0.02)',
                                                borderRadius: '12px',
                                                border: p.puuid === selectedAccount?.puuid
                                                    ? '1px solid rgba(139, 92, 246, 0.4)'
                                                    : '1px solid transparent'
                                            }}>
                                                <img
                                                    src={`https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/${p.championId}.png`}
                                                    alt="Champion"
                                                    style={{ width: '48px', height: '48px', borderRadius: '12px' }}
                                                />
                                                <div style={{ flex: 1 }}>
                                                    <div style={{
                                                        color: p.puuid === selectedAccount?.puuid ? '#a78bfa' : '#fff',
                                                        fontWeight: '700',
                                                        fontSize: '14px'
                                                    }}>
                                                        {p.riotId || p.summonerName || 'Jugador'}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default LiveGame;
