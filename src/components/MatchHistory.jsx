import React, { useState, useEffect } from 'react';
import { riotService } from '../services/riotApi';
import EnhancedMatchCard from './EnhancedMatchCard';
import LoadingSpinner from './LoadingSpinner';
import { FaHistory, FaArrowLeft } from 'react-icons/fa';

const MatchHistory = ({ puuid, platform, apiKey, onClose }) => {
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);

useEffect(() => {
        const fetchMatches = async () => {
            setLoading(true);
            try {
                const matchIds = await riotService.getMatches(puuid, platform, 10, apiKey);
                
                // Sequential loading with delays to avoid rate limiting
                const results = [];
                for (let i = 0; i < matchIds.length; i++) {
                    try {
                        const match = await riotService.getMatch(matchIds[i], platform, apiKey);
                        results.push(match);
                        
                        // Update UI progressively
                        setMatches([...results]);
                        
                        // Small delay between requests
                        if (i < matchIds.length - 1) {
                            await new Promise(resolve => setTimeout(resolve, 200));
                        }
                    } catch (error) {
                        console.error(`Error loading match ${matchIds[i]}:`, error);
                        // Continue with other matches even if one fails
                        continue;
                    }
                }
                
                setMatches(results);
            } catch (error) {
                console.error("Error loading history:", error);
            } finally {
                setLoading(false);
            }
        };

        if (puuid) fetchMatches();
    }, [puuid, platform, apiKey]);

    return (
        <div style={{ paddingBottom: '20px' }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '32px',
                paddingBottom: '20px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        background: 'rgba(139, 92, 246, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(139, 92, 246, 0.2)',
                        boxShadow: '0 0 15px rgba(139, 92, 246, 0.1)'
                    }}>
                        <FaHistory style={{ fontSize: '22px', color: '#a78bfa' }} />
                    </div>
                    <div>
                        <h2 style={{
                            fontSize: '20px',
                            fontWeight: '800',
                            color: '#fff',
                            marginBottom: '4px',
                            letterSpacing: '-0.5px'
                        }}>
                            Historial de Partidas
                        </h2>
                        <p style={{
                            fontSize: '11px',
                            color: '#6e7681',
                            margin: 0,
                            fontWeight: '600',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            opacity: 0.8
                        }}>
                            Últimas 10 sesiones
                        </p>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    style={{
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
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(139, 92, 246, 0.1)';
                        e.currentTarget.style.borderColor = '#8b5cf6';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 6px 15px rgba(139, 92, 246, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.3)';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
                    }}
                >
                    <FaArrowLeft style={{ fontSize: '13px', color: '#a78bfa' }} />
                    <span>Volver</span>
                </button>
            </div>

            {/* Matches List */}
            {loading ? (
                <div style={{
                    padding: '60px 20px',
                    textAlign: 'center'
                }}>
                    <LoadingSpinner size="large" text="Cargando partidas..." />
                </div>
            ) : matches.length > 0 ? (
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px'
                }}>
                    {matches.map(match => (
                        <EnhancedMatchCard
                            key={match.metadata.matchId}
                            match={match}
                            puuid={puuid}
                        />
                    ))}
                </div>
            ) : (
                <div className="panel" style={{
                    padding: '60px 20px',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px', opacity: 0.3 }}>🎮</div>
                    <div style={{ color: '#8b949e', fontSize: '16px', marginBottom: '8px' }}>
                        No se encontraron partidas recientes
                    </div>
                    <div style={{ color: '#6e7681', fontSize: '14px' }}>
                        Juega algunas partidas y vuelve a intentarlo
                    </div>
                </div>
            )}
        </div>
    );
};

export default MatchHistory;
