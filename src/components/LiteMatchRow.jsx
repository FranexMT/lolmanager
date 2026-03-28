import React from 'react';

// Ultra-lightweight match row for maximum performance
const LiteMatchRow = React.memo(({ simpleStats }) => {
    if (!simpleStats) return null;

    const { champion, role, dpm, cs, kda, gold, win } = simpleStats;

    return (
        <div
            className={`match-row ${win ? 'match-row-win' : 'match-row-loss'}`}
            role="article"
            aria-label={`Partida con ${champion}, resultado: ${win ? 'Victoria' : 'Derrota'}`}
        >
            {/* Champion Icon */}
            <img
                src={`https://ddragon.leagueoflegends.com/cdn/14.1.1/img/champion/${champion}.png`}
                alt={`Icono de ${champion}`}
                className="match-champion-img"
                loading="lazy"
            />

            {/* Champion Name & Role */}
            <div className="match-info">
                <div className="match-name">{champion}</div>
                <div className="match-role-text">{role}</div>
            </div>

            {/* KDA */}
            <div className="match-stat-box">
                {kda} <span className="match-stat-label">KDA</span>
            </div>

            {/* CS */}
            <div className="match-stat-box" style={{ color: '#f59e0b' }}>
                {cs} <span className="match-stat-label">CS</span>
            </div>

            {/* Gold */}
            <div className="match-stat-box" style={{ color: '#fcd34d' }}>
                {gold}k
            </div>

            {/* DPM - Main Focus */}
            <div className="match-dpm-badge">
                <div className="match-dpm-value">{dpm}</div>
                <div className="match-role-text" style={{ fontSize: '9px', letterSpacing: '0.5px' }}>DPM</div>
            </div>

            {/* Result */}
            <div className={`match-result-badge ${win ? 'result-win' : 'result-loss'}`}>
                {win ? 'VICTORIA' : 'DERROTA'}
            </div>
        </div>
    );
});

export default LiteMatchRow;
