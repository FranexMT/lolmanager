import React, { useState } from 'react';
import { FaUser, FaLock, FaArrowRight } from 'react-icons/fa';

const SimpleLogin = ({ onLogin }) => {
    const [profile, setProfile] = useState('');
    const [code, setCode] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!profile || !code) return;
        setLoading(true);
        setTimeout(() => {
            onLogin({ profile, code });
            setLoading(false);
        }, 800);
    };

    return (
        <div className="login-container" role="dialog" aria-labelledby="login-title">
            <div className="panel">
                <h1 id="login-title" className="login-title">Aether</h1>
                <p className="login-subtitle">Ingresa con un perfil para sincronizar tus cuentas</p>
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
                        <label htmlFor="code-input" className="form-label">CÓDIGO DE ACCESO</label>
                        <div className="input-wrapper">
                            <FaLock className="input-icon" />
                            <input
                                id="code-input"
                                type="password"
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                placeholder="Ej: 1234"
                                className="form-input"
                                required
                                aria-required="true"
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="form-button"
                        aria-label="Entrar a perfil"
                    >
                        {loading ? 'Entrando...' : (<><span>Entrar a Perfil</span> <FaArrowRight /></>)}
                    </button>
                </form>
                <div className="note-text">* Los datos se guardarán bajo esta combinación de nombre y código.</div>
            </div>
        </div>
    );
};

export default SimpleLogin;



