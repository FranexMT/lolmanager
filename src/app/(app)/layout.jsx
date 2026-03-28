'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { riotService } from '../../services/riotApi';
import { getAccountData } from '../../hooks/useAccountData';
import { FaTimes, FaBars } from 'react-icons/fa';
import Sidebar from '../../components/Sidebar';
import Auth from '../../components/Auth';
import ErrorBoundary from '../../components/ErrorBoundary';
import { useToast } from '../../components/Toast';
import { useApp } from '../../context/AppContext';

export default function AppLayout({ children }) {
    const pathname = usePathname();
    const { addToast, ToastProvider } = useToast();
    const { user, setUser, logout, apiKey, setApiKey, accounts, addAccount } = useApp();

    const [riotIdInput, setRiotIdInput] = useState('');
    const [platform, setPlatform] = useState('la1');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showSettings, setShowSettings] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        setSidebarOpen(false);
    }, [pathname]);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!riotIdInput.includes('#')) {
            setError('Formato inválido. Usa: Nombre #TAG');
            return;
        }
        const [gameName, tagLine] = riotIdInput.split('#');
        if (!gameName?.trim() || !tagLine?.trim()) {
            setError('Por favor ingresa nombre y tag.');
            return;
        }
        setLoading(true);
        setError(null);
        try {
            const sanitizedKey = apiKey.trim();
            const account = await riotService.getAccount(gameName.trim(), tagLine.replace('#', '').trim(), platform, sanitizedKey);
            if (accounts.some(acc => acc.puuid === account.puuid)) {
                setError('¡Esta cuenta ya está agregada!');
                setLoading(false);
                return;
            }
            const { summoner, leagues, rankMatches, lastRankedDate, ladderRank, toNextTier } = await getAccountData(
                account.puuid,
                platform,
                sanitizedKey
            );
            const newAccount = {
                ...summoner,
                gameName: account.gameName,
                tagLine: account.tagLine,
                leagues,
                platform,
                lastRankedDate,
                rankMatches,
                ladderRank,
                toNextTier
            };
            await addAccount(newAccount);
            if (user) addToast('Guardada en la nube', 'success');
            addToast(`${newAccount.gameName} agregada correctamente`, 'success');
            setRiotIdInput('');
        } catch (err) {
            console.error(err);
            if (err.response?.status === 403 || err.response?.status === 401) {
                setError('API Key inválida o expirada. Revisa la configuración ⚙️');
                setShowSettings(true);
            } else if (err.response?.status === 404) {
                setError('No se encontró el usuario. Verifica Nombre#Tag y la Región.');
            } else if (err.response?.status === 429) {
                const retryAfter = err.response.headers['retry-after'];
                const waitTime = retryAfter ? parseInt(retryAfter) : 2;
                setError(`Límite de solicitudes excedido. Esperando ${waitTime} segundos...`);
                setTimeout(() => {
                    setError(null);
                    handleSearch({ preventDefault: () => {} });
                }, waitTime * 1000);
            } else {
                setError('Error al buscar la cuenta. Revisa la consola.');
            }
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return <Auth onLogin={setUser} />;
    }

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <button
                type="button"
                className="sidebar-mobile-toggle"
                onClick={() => setSidebarOpen(true)}
                aria-label="Abrir menú"
            >
                <FaBars size={20} />
            </button>
            <div
                className={`sidebar-overlay ${sidebarOpen ? 'sidebar-overlay-visible' : ''}`}
                onClick={() => setSidebarOpen(false)}
                onKeyDown={(e) => e.key === 'Escape' && setSidebarOpen(false)}
                role="button"
                tabIndex={-1}
                aria-hidden={!sidebarOpen}
            />
            <div className={`sidebar-root ${sidebarOpen ? 'sidebar-open' : ''}`}>
                <Sidebar
                    pathname={pathname}
                    user={user}
                    onLogout={logout}
                    riotIdInput={riotIdInput}
                    setRiotIdInput={setRiotIdInput}
                    platform={platform}
                    setPlatform={setPlatform}
                    loading={loading}
                    handleSearch={handleSearch}
                    error={error}
                    showSettings={showSettings}
                    setShowSettings={setShowSettings}
                    onNavigate={() => setSidebarOpen(false)}
                />
            </div>
            <main className="app-container" style={{
                padding: '20px',
                flex: 1,
                marginLeft: '240px',
                maxWidth: '100%',
                transition: 'margin-left 0.3s ease',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column'
            }}>
                <ToastProvider />
                <ErrorBoundary>
                    <header className="page-header">
                        <div className="page-header-logo">
                            <img src="/logo.png" alt="Aether" className="page-header-logo-img" />
                        </div>
                        <div className="page-header-divider" />
                    </header>

                    {showSettings && (
                        <div className="panel panel-settings">
                            <div className="panel-settings-header">
                                <h3 className="panel-settings-title">⚙️ Configuración Global</h3>
                                <button
                                    type="button"
                                    onClick={() => setShowSettings(false)}
                                    className="panel-settings-close"
                                    aria-label="Cerrar configuración"
                                >
                                    <FaTimes />
                                </button>
                            </div>
                            <div className="panel-settings-body">
                                <label htmlFor="riot-api-key" className="panel-settings-label">RIOT API KEY</label>
                                <div className="panel-settings-row">
                                    <input
                                        id="riot-api-key"
                                        type="text"
                                        value={apiKey}
                                        onChange={(e) => setApiKey(e.target.value)}
                                        placeholder="Pegar RGAPI-..."
                                        className="panel-settings-input"
                                    />
                                    <button type="button" onClick={() => setShowSettings(false)} className="panel-settings-save">
                                        Guardar
                                    </button>
                                </div>
                                <p className="panel-settings-hint">
                                    Esta llave es necesaria para consultar datos de Riot Games. Procura mantenerla actualizada.
                                </p>
                            </div>
                        </div>
                    )}

                    {children}
                </ErrorBoundary>
            </main>
        </div>
    );
}
