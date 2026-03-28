import React from 'react';

const ChampionIcon = ({
    championId,
    championName,
    size = 48,
    style = {}
}) => {
    // Champion icon URL from Data Dragon
    const iconUrl = championId
        ? `https://ddragon.leagueoflegends.com/cdn/15.24.1/img/champion/${championName}.png`
        : `https://ddragon.leagueoflegends.com/cdn/15.24.1/img/profileicon/29.png`; // Fallback icon

    return (
        <div
            style={{
                width: `${size}px`,
                height: `${size}px`,
                borderRadius: '8px',
                overflow: 'hidden',
                border: '2px solid #31313c',
                background: '#1c1c1f',
                position: 'relative',
                ...style
            }}
            title={championName || 'Unknown Champion'}
        >
            <img
                src={iconUrl}
                alt={championName || 'Champion'}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                }}
                onError={(e) => {
                    // Fallback to generic icon on error
                    e.target.src = 'https://ddragon.leagueoflegends.com/cdn/15.24.1/img/profileicon/29.png';
                }}
            />
        </div>
    );
};

export default ChampionIcon;
