import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('ErrorBoundary caught an error', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div role="alert" style={{
                    padding: '2rem',
                    textAlign: 'center',
                    color: 'var(--text-primary)',
                    background: 'var(--bg-secondary)'
                }}>
                    <h2>Algo salió mal.</h2>
                    <p>{this.state.error?.toString()}</p>
                    <button onClick={() => this.setState({ hasError: false, error: null })}
                        style={{
                            marginTop: '1rem',
                            padding: '0.5rem 1rem',
                            background: 'var(--accent-color)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Intentar de nuevo
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
