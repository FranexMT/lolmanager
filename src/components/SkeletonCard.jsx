import React from 'react';

const SkeletonCard = () => {
    return (
        <div className="account-card panel skeleton" style={{
            padding: '16px',
            marginBottom: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            position: 'relative'
        }}>
            {/* Icon Skeleton */}
            <div className="skeleton-icon" style={{
                width: '56px',
                height: '56px',
                borderRadius: '12px',
                background: 'linear-gradient(90deg, #1c1c1f 25%, #2a2a35 50%, #1c1c1f 75%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 1.5s infinite'
            }}></div>

            {/* Info Skeleton */}
            <div style={{ flex: 1 }}>
                {/* Name */}
                <div className="skeleton-text" style={{
                    width: '180px',
                    height: '16px',
                    borderRadius: '4px',
                    marginBottom: '8px',
                    background: 'linear-gradient(90deg, #1c1c1f 25%, #2a2a35 50%, #1c1c1f 75%)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 1.5s infinite'
                }}></div>

                {/* Rank */}
                <div className="skeleton-text" style={{
                    width: '120px',
                    height: '13px',
                    borderRadius: '4px',
                    marginBottom: '6px',
                    background: 'linear-gradient(90deg, #1c1c1f 25%, #2a2a35 50%, #1c1c1f 75%)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 1.5s infinite',
                    animationDelay: '0.1s'
                }}></div>

                {/* Decay badge */}
                <div className="skeleton-text" style={{
                    width: '100px',
                    height: '24px',
                    borderRadius: '6px',
                    background: 'linear-gradient(90deg, #1c1c1f 25%, #2a2a35 50%, #1c1c1f 75%)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 1.5s infinite',
                    animationDelay: '0.2s'
                }}></div>
            </div>

            {/* Emblem Skeleton */}
            <div className="skeleton-emblem" style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'linear-gradient(90deg, #1c1c1f 25%, #2a2a35 50%, #1c1c1f 75%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 1.5s infinite',
                animationDelay: '0.3s'
            }}></div>
        </div>
    );
};

export default SkeletonCard;
