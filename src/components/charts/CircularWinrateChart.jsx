import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { chartColors } from './chartTheme';

const CircularWinrateChart = ({ wins, losses, size = 220 }) => {
    const totalGames = wins + losses;
    const winrate = totalGames > 0 ? Math.round((wins / totalGames) * 100) : 0;

    const data = [
        { name: 'Wins', value: wins },
        { name: 'Losses', value: losses }
    ];

    const getWinrateColor = () => {
        if (winrate >= 60) return '#10b981';
        if (winrate >= 50) return '#8b5cf6';
        return '#ef4444';
    };

    const mainColor = getWinrateColor();

    return (
        <div style={{
            position: 'relative',
            width: `${size}px`,
            height: `${size}px`,
            margin: '0 auto',
            filter: `drop-shadow(0 0 15px ${mainColor}15)`
        }}>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={size * 0.38}
                        outerRadius={size * 0.46}
                        paddingAngle={4}
                        dataKey="value"
                        startAngle={90}
                        endAngle={450}
                        animationDuration={1500}
                    >
                        <Cell fill={mainColor} stroke="none" />
                        <Cell fill="rgba(255,255,255,0.05)" stroke="none" />
                    </Pie>
                </PieChart>
            </ResponsiveContainer>

            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                width: '100%'
            }}>
                <div style={{
                    fontSize: `${size * 0.22}px`,
                    fontWeight: '900',
                    color: '#fff',
                    lineHeight: 1,
                    fontFamily: '"Outfit", sans-serif',
                    textShadow: `0 0 20px ${mainColor}40`
                }}>
                    {winrate}<span style={{ fontSize: '0.5em', opacity: 0.6 }}>%</span>
                </div>
                <div style={{
                    fontSize: '9px',
                    color: '#94a3b8',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px',
                    marginTop: '4px'
                }}>
                    Winrate
                </div>
            </div>

            <div style={{
                position: 'absolute',
                bottom: '-20px',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                background: 'rgba(255, 255, 255, 0.03)',
                padding: '4px 12px',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                fontSize: '11px',
                fontWeight: '700',
                whiteSpace: 'nowrap'
            }}>
                <span style={{ color: '#10b981' }}>{wins}W</span>
                <span style={{ width: '1px', height: '10px', background: 'rgba(255,255,255,0.1)' }}></span>
                <span style={{ color: '#ef4444' }}>{losses}L</span>
            </div>
        </div>
    );
};

export default CircularWinrateChart;
