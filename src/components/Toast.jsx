import React, { useState, useEffect } from 'react';

let toastCounter = 0;

const Toast = ({ message, type = 'info', duration = 3000, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const getStyles = () => {
        const baseStyle = {
            padding: '12px 16px',
            borderRadius: '8px',
            marginBottom: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            fontWeight: '500',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            animation: 'slideInRight 0.3s ease-out',
            minWidth: '280px',
            maxWidth: '400px'
        };

        const types = {
            success: {
                background: '#0ac8b920',
                border: '1px solid #0ac8b940',
                color: '#0ac8b9'
            },
            error: {
                background: '#e8405720',
                border: '1px solid #e8405740',
                color: '#e84057'
            },
            warning: {
                background: '#e1925520',
                border: '1px solid #e1925540',
                color: '#e19255'
            },
            info: {
                background: '#5383e820',
                border: '1px solid #5383e840',
                color: '#5383e8'
            }
        };

        return { ...baseStyle, ...types[type] };
    };

    const getIcon = () => {
        const icons = {
            success: '✓',
            error: '✕',
            warning: '⚠',
            info: 'ℹ'
        };
        return icons[type];
    };

    return (
        <div style={getStyles()}>
            <span style={{ fontSize: '18px' }}>{getIcon()}</span>
            <span style={{ flex: 1 }}>{message}</span>
            <button
                onClick={onClose}
                style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'inherit',
                    cursor: 'pointer',
                    padding: '4px',
                    opacity: 0.7
                }}
            >
                ✕
            </button>
        </div>
    );
};

const ToastContainer = ({ toasts, removeToast }) => {
    return (
        <div
            style={{
                position: 'fixed',
                top: '16px',
                right: '16px',
                zIndex: 9999,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end'
            }}
            aria-live="polite"
            aria-atomic="true"
        >
            {toasts.map(toast => (
                <Toast
                    key={toast.id}
                    message={toast.message}
                    type={toast.type}
                    duration={toast.duration}
                    onClose={() => removeToast(toast.id)}
                />
            ))}
        </div>
    );
};

// Hook para usar toasts
export const useToast = () => {
    const [toasts, setToasts] = useState([]);

    const addToast = (message, type = 'info', duration = 3000) => {
        const id = toastCounter++;
        setToasts(prev => [...prev, { id, message, type, duration }]);
    };

    const removeToast = (id) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    };

    const ToastProvider = () => (
        <ToastContainer toasts={toasts} removeToast={removeToast} />
    );

    return { addToast, ToastProvider };
};

export default Toast;
