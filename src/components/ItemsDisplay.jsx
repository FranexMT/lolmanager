import React from 'react';

const ItemsDisplay = ({ items = [], size = 32, variant = 'row' }) => {
    // Items array default: [0..6] (6 items + 1 trinket at index 6)
    const itemSlots = items.length > 0 ? items : [0, 0, 0, 0, 0, 0, 0];

    const getItemUrl = (itemId) => {
        if (!itemId || itemId === 0) return null;
        return `https://ddragon.leagueoflegends.com/cdn/15.24.1/img/item/${itemId}.png`;
    };

    const renderItem = (itemId, index) => (
        <div
            key={index}
            style={{
                width: `${size}px`,
                height: `${size}px`,
                borderRadius: '3px',
                background: itemId && itemId !== 0 ? '#0d1117' : '#30363d50',
                border: '1px solid #30363d',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            {itemId && itemId !== 0 ? (
                <img
                    src={getItemUrl(itemId)}
                    alt=""
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => { e.target.style.display = 'none'; }}
                />
            ) : null}
        </div>
    );

    if (variant === 'grid') {
        // Grid mapping:
        // Row 1: Item 0, 1, 2, 6 (Trinket)
        // Row 2: Item 3, 4, 5
        const row1Indices = [0, 1, 2, 6];
        const row2Indices = [3, 4, 5];

        return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <div style={{ display: 'flex', gap: '2px' }}>
                    {row1Indices.map(i => renderItem(itemSlots[i], i))}
                </div>
                <div style={{ display: 'flex', gap: '2px' }}>
                    {row2Indices.map(i => renderItem(itemSlots[i], i))}
                </div>
            </div>
        );
    }

    // Default Row Behavior
    return (
        <div style={{ display: 'flex', gap: '2px', flexWrap: 'wrap' }}>
            {itemSlots.slice(0, 7).map((itemId, index) => renderItem(itemId, index))}
        </div>
    );
};

export default ItemsDisplay;
