import React from 'react';

const LoadingSpinner = ({
    size = 'medium',
    variant = 'ring',
    color = '#5383e8',
    text = null
}) => {
    const sizes = {
        small: 20,
        medium: 40,
        large: 60
    };

    const spinnerSize = sizes[size] || sizes.medium;

    const renderSpinner = () => {
        if (variant === 'ring') {
            return (
                <div
                    style={{
                        width: `${spinnerSize}px`,
                        height: `${spinnerSize}px`,
                        border: `${spinnerSize / 10}px solid rgba(255, 255, 255, 0.1)`,
                        borderTop: `${spinnerSize / 10}px solid ${color}`,
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                    }}
                />
            );
        }

        if (variant === 'dots') {
            return (
                <div style={{
                    display: 'flex',
                    gap: `${spinnerSize / 6}px`,
                    alignItems: 'center'
                }}>
                    {[0, 1, 2].map((i) => (
                        <div
                            key={i}
                            style={{
                                width: `${spinnerSize / 4}px`,
                                height: `${spinnerSize / 4}px`,
                                borderRadius: '50%',
                                background: color,
                                animation: `pulse 1.4s infinite ease-in-out`,
                                animationDelay: `${i * 0.16}s`
                            }}
                        />
                    ))}
                </div>
            );
        }

        if (variant === 'pulse') {
            return (
                <div
                    style={{
                        width: `${spinnerSize}px`,
                        height: `${spinnerSize}px`,
                        borderRadius: '50%',
                        background: color,
                        animation: 'pulse 1.5s infinite ease-in-out'
                    }}
                />
            );
        }

        return null;
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px'
        }}>
            {renderSpinner()}
            {text && (
                <div style={{
                    color: '#9e9eb1',
                    fontSize: '14px',
                    fontWeight: '500'
                }}>
                    {text}
                </div>
            )}
        </div>
    );
};

// Add keyframes to document if not exists
if (typeof document !== 'undefined') {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    if (!document.querySelector('style[data-spinner-keyframes]')) {
        style.setAttribute('data-spinner-keyframes', '');
        document.head.appendChild(style);
    }
}

export default LoadingSpinner;
