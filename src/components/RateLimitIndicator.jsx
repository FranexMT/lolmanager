import React, { useState, useEffect } from 'react';
import { FaExclamationTriangle, FaClock, FaSync } from 'react-icons/fa';

const RateLimitIndicator = ({ isActive, retryAfter, onRetry }) => {
    const [countdown, setCountdown] = useState(retryAfter || 0);

    useEffect(() => {
        if (isActive && countdown > 0) {
            const timer = setInterval(() => {
                setCountdown(prev => {
                    if (prev <= 1) {
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);

            return () => clearInterval(timer);
        }
    }, [isActive, countdown]);

    if (!isActive) return null;

    return (
        <div style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: 'rgba(255, 193, 7, 0.1)',
            border: '1px solid rgba(255, 193, 7, 0.3)',
            borderRadius: '12px',
            padding: '16px',
            color: '#ffc107',
            fontSize: '14px',
            fontWeight: '600',
            boxShadow: '0 4px 12px rgba(255, 193, 7, 0.1)',
            backdropFilter: 'blur(10px)',
            zIndex: 1000,
            minWidth: '300px',
            animation: 'slideIn 0.3s ease-out'
        }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '8px'
            }}>
                <FaExclamationTriangle style={{ fontSize: '16px' }} />
                <span>Límite de solicitudes alcanzado</span>
            </div>
            
            {countdown > 0 ? (
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '12px',
                    color: '#ffeb3b'
                }}>
                    <FaClock style={{ fontSize: '12px' }} />
                    <span>Reintentando en {countdown}s...</span>
                </div>
            ) : (
                <div style={{
                    marginTop: '8px'
                }}>
                    <button
                        onClick={onRetry}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '6px 12px',
                            background: 'rgba(255, 193, 7, 0.2)',
                            border: '1px solid rgba(255, 193, 7, 0.4)',
                            borderRadius: '6px',
                            color: '#ffc107',
                            fontSize: '12px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(255, 193, 7, 0.3)';
                            e.currentTarget.style.borderColor = '#ffc107';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'rgba(255, 193, 7, 0.2)';
                            e.currentTarget.style.borderColor = 'rgba(255, 193, 7, 0.4)';
                        }}
                    >
                        <FaSync style={{ fontSize: '10px' }} />
                        Reintentar ahora
                    </button>
                </div>
            )}
        </div>
    );
};

export default RateLimitIndicator;