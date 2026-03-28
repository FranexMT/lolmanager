import React from 'react';

const StatsCard = ({
    title,
    value,
    subtitle,
    icon,
    variant = 'primary',
    className = '',
    style = {}
}) => {
    const getColorScheme = () => {
        const schemes = {
            primary: {
                bg: '#5383e820',
                border: '#5383e840',
                color: '#5383e8'
            },
            success: {
                bg: '#0ac8b920',
                border: '#0ac8b940',
                color: '#0ac8b9'
            },
            warning: {
                bg: '#e1925520',
                border: '#e1925540',
                color: '#e19255'
            },
            danger: {
                bg: '#e8405720',
                border: '#e8405740',
                color: '#e84057'
            },
            gold: {
                bg: '#c8aa6e20',
                border: '#c8aa6e40',
                color: '#c8aa6e'
            }
        };
        return schemes[variant] || schemes.primary;
    };

    const colors = getColorScheme();

    return (
        <div
            className={`stats-card-base ${className}`}
            role="region"
            aria-label={`Estadística de ${title}: ${value}`}
            style={{
                background: colors.bg,
                border: `1px solid ${colors.border}`,
                ...style
            }}
        >
            <div className="stats-card-header">
                <div className="stats-card-title-text">
                    {title}
                </div>
                {icon && (
                    <div style={{ fontSize: '20px', opacity: 0.6 }}>
                        {icon}
                    </div>
                )}
            </div>

            <div
                className="stats-card-value-text"
                style={{ color: colors.color }}
            >
                {value}
            </div>

            {subtitle && (
                <div className="stats-card-subtitle-text">
                    {subtitle}
                </div>
            )}
        </div>
    );
};

export default StatsCard;
