import React, { useState } from 'react';
import { FaUser, FaLock, FaArrowRight, FaUserPlus, FaKey } from 'react-icons/fa';

const Auth = ({ onLogin }) => {
    const [mode, setMode] = useState('login'); // 'login', 'register', 'forgot'
    const [profile, setProfile] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Password strength calculation
    const getPasswordStrength = (pwd) => {
        if (!pwd) return { strength: 0, label: '', color: '#64748b' };
        let strength = 0;
        if (pwd.length >= 4) strength++;
        if (pwd.length >= 8) strength++;
        if (/[A-Z]/.test(pwd)) strength++;
        if (/[0-9]/.test(pwd)) strength++;
        if (/[^A-Za-z0-9]/.test(pwd)) strength++;

        if (strength <= 1) return { strength: 1, label: 'Débil', color: '#ef4444' };
        if (strength <= 3) return { strength: 2, label: 'Media', color: '#f59e0b' };
        return { strength: 3, label: 'Fuerte', color: '#10b981' };
    };

    const passwordStrength = mode === 'register' ? getPasswordStrength(password) : null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!profile || !password) {
            setError('Por favor completa todos los campos');
            return;
        }

        if (mode === 'register' || mode === 'forgot') {
            if (password !== confirmPassword) {
                setError('Las contraseñas no coinciden');
                return;
            }
            if (password.length < 4) {
                setError('La contraseña debe tener al menos 4 caracteres');
                return;
            }
        }

        setLoading(true);

        try {
            // Check if running in browser
            if (typeof window === 'undefined') {
                throw new Error('No disponible en servidor');
            }

            const users = JSON.parse(localStorage.getItem('aether-users') || '{}');

            if (mode === 'register') {
                // Check if user exists
                if (users[profile]) {
                    setError('Este perfil ya existe. Intenta iniciar sesión.');
                    setLoading(false);
                    return;
                }
                // Create new user
                users[profile] = { password, createdAt: new Date().toISOString() };
                localStorage.setItem('aether-users', JSON.stringify(users));

                setTimeout(() => {
                    onLogin({ profile, code: password });
                    setLoading(false);
                }, 800);
            } else if (mode === 'forgot') {
                // Check if user exists
                if (!users[profile]) {
                    setError('Este perfil no existe. Crea una cuenta nueva.');
                    setLoading(false);
                    return;
                }
                // Update password
                users[profile].password = password;
                users[profile].updatedAt = new Date().toISOString();
                localStorage.setItem('aether-users', JSON.stringify(users));

                setTimeout(() => {
                    onLogin({ profile, code: password });
                    setLoading(false);
                }, 800);
            } else {
                // Login mode
                if (!users[profile]) {
                    setError('Perfil no encontrado. ¿Quieres crear una cuenta?');
                    setLoading(false);
                    return;
                }
                if (users[profile].password !== password) {
                    setError('Contraseña incorrecta');
                    setLoading(false);
                    return;
                }

                setTimeout(() => {
                    onLogin({ profile, code: password });
                    setLoading(false);
                }, 800);
            }
        } catch (err) {
            setError('Error al procesar la solicitud');
            setLoading(false);
        }
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setError('');
        setPassword('');
        setConfirmPassword('');
    };

    return (
        <div className="login-container" role="dialog" aria-labelledby="auth-title">
            <div className="panel" style={{ maxWidth: '420px', width: '100%' }}>
                <h1 id="auth-title" className="login-title">Aether</h1>
                <p className="login-subtitle">
                    {mode === 'login' && 'Ingresa con tu perfil para sincronizar tus cuentas'}
                    {mode === 'register' && 'Crea un nuevo perfil para empezar'}
                    {mode === 'forgot' && 'Recupera el acceso a tu perfil'}
                </p>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="profile-input" className="form-label">NOMBRE DE PERFIL</label>
                        <div className="input-wrapper">
                            <FaUser className="input-icon" />
                            <input
                                id="profile-input"
                                type="text"
                                value={profile}
                                onChange={(e) => setProfile(e.target.value)}
                                placeholder="Ej: Frank"
                                className="form-input"
                                required
                                aria-required="true"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="password-input" className="form-label">
                            {mode === 'forgot' ? 'NUEVA CONTRASEÑA' : 'CONTRASEÑA'}
                        </label>
                        <div className="input-wrapper">
                            <FaLock className="input-icon" />
                            <input
                                id="password-input"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="form-input"
                                required
                                aria-required="true"
                            />
                        </div>
                        {mode === 'register' && password && (
                            <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ flex: 1, height: '4px', background: '#1c1c24', borderRadius: '2px', overflow: 'hidden' }}>
                                    <div style={{
                                        width: `${(passwordStrength.strength / 3) * 100}%`,
                                        height: '100%',
                                        background: passwordStrength.color,
                                        transition: 'all 0.3s ease'
                                    }} />
                                </div>
                                <span style={{ fontSize: '11px', color: passwordStrength.color, fontWeight: '600' }}>
                                    {passwordStrength.label}
                                </span>
                            </div>
                        )}
                    </div>

                    {(mode === 'register' || mode === 'forgot') && (
                        <div className="form-group">
                            <label htmlFor="confirm-password-input" className="form-label">CONFIRMAR CONTRASEÑA</label>
                            <div className="input-wrapper">
                                <FaLock className="input-icon" />
                                <input
                                    id="confirm-password-input"
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="form-input"
                                    required
                                    aria-required="true"
                                />
                            </div>
                        </div>
                    )}

                    {error && (
                        <div style={{
                            padding: '12px',
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid rgba(239, 68, 68, 0.3)',
                            borderRadius: '8px',
                            color: '#ef4444',
                            fontSize: '13px',
                            marginBottom: '16px'
                        }}>
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="form-button"
                        aria-label={mode === 'login' ? 'Entrar' : mode === 'register' ? 'Crear cuenta' : 'Recuperar acceso'}
                    >
                        {loading ? 'Procesando...' : (
                            <>
                                <span>
                                    {mode === 'login' && 'Entrar a Perfil'}
                                    {mode === 'register' && 'Crear Cuenta'}
                                    {mode === 'forgot' && 'Recuperar Acceso'}
                                </span>
                                {mode === 'login' && <FaArrowRight />}
                                {mode === 'register' && <FaUserPlus />}
                                {mode === 'forgot' && <FaKey />}
                            </>
                        )}
                    </button>
                </form>

                <div style={{ marginTop: '24px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {mode === 'login' && (
                        <>
                            <button
                                onClick={() => switchMode('register')}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: '#5383e8',
                                    fontSize: '13px',
                                    cursor: 'pointer',
                                    fontWeight: '600'
                                }}
                            >
                                ¿No tienes cuenta? Crear una
                            </button>
                            <button
                                onClick={() => switchMode('forgot')}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: '#94a3b8',
                                    fontSize: '12px',
                                    cursor: 'pointer'
                                }}
                            >
                                ¿Olvidaste tu contraseña?
                            </button>
                        </>
                    )}
                    {(mode === 'register' || mode === 'forgot') && (
                        <button
                            onClick={() => switchMode('login')}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#5383e8',
                                fontSize: '13px',
                                cursor: 'pointer',
                                fontWeight: '600'
                            }}
                        >
                            ← Volver al inicio de sesión
                        </button>
                    )}
                </div>

                <div className="note-text" style={{ marginTop: '16px' }}>
                    {mode === 'login' && '* Tus datos están guardados localmente en este navegador'}
                    {mode === 'register' && '* Tu perfil se guardará de forma segura en este dispositivo'}
                    {mode === 'forgot' && '* Podrás establecer una nueva contraseña para tu perfil'}
                </div>
            </div>
        </div>
    );
};

export default Auth;
