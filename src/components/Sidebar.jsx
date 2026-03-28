'use client';

import React from 'react';
import Link from 'next/link';
import SearchBar from './SearchBar';
import { FaSignOutAlt, FaCog } from 'react-icons/fa';

const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/dpm', label: 'DPM Stats', icon: '⚔️' },
    { path: '/champions', label: 'Campeones', icon: '🏆' },
    { path: '/mastery', label: 'Maestría', icon: '🏅' },
    { path: '/history', label: 'Historial', icon: '📜' },
    { path: '/leaderboard', label: 'Ranking', icon: '🌍' },
    { path: '/insights', label: 'Insights', icon: '📈' },
    { path: '/live', label: 'Live Game', icon: '🎯' }
];

export default function Sidebar({
    pathname = '',
    user,
    onLogout,
    riotIdInput,
    setRiotIdInput,
    platform,
    setPlatform,
    loading,
    handleSearch,
    error,
    showSettings,
    setShowSettings,
    onNavigate
}) {
    const isActive = (path) => pathname === path || (path === '/dashboard' && (pathname === '/' || pathname === ''));

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div>
                    <div className="sidebar-logo-wrap">
                        <img src="/logo.png" alt="Aether" className="sidebar-logo-img" />
                    </div>
                    <div className="sidebar-subtitle">Pro Tracker</div>
                </div>
                <button
                    type="button"
                    onClick={() => setShowSettings(!showSettings)}
                    className="sidebar-settings-btn"
                    aria-label={showSettings ? 'Cerrar configuración' : 'Abrir configuración'}
                    style={{ color: showSettings ? '#8b5cf6' : '#64748b' }}
                >
                    <FaCog style={{ fontSize: '18px', transform: showSettings ? 'rotate(90deg)' : 'rotate(0)', transition: 'transform 0.3s' }} />
                </button>
            </div>

            {user && (
                <div className="sidebar-profile">
                    <div className="sidebar-profile-avatar">{user.profile[0].toUpperCase()}</div>
                    <div className="sidebar-profile-info">
                        <div className="sidebar-profile-name">{user.profile}</div>
                        <div className="sidebar-profile-badge">Perfil Activo</div>
                    </div>
                </div>
            )}

            <nav className="sidebar-nav" aria-label="Navegación principal">
                <div className="sidebar-nav-label">Navigation</div>
                <div className="sidebar-nav-list">
                    {navItems.map(item => {
                        const active = isActive(item.path);
                        return (
                            <Link
                                key={item.path}
                                href={item.path}
                                className={`sidebar-item ${active ? 'sidebar-item-active' : ''}`}
                                aria-current={active ? 'page' : undefined}
                                onClick={onNavigate}
                            >
                                {active && <span className="sidebar-item-indicator" />}
                                <span className="sidebar-item-icon">{item.icon}</span>
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>

            <div className="sidebar-add-account">
                <div className="sidebar-add-label">Add Account</div>
                <SearchBar
                    riotIdInput={riotIdInput}
                    setRiotIdInput={setRiotIdInput}
                    platform={platform}
                    setPlatform={setPlatform}
                    loading={loading}
                    handleSearch={handleSearch}
                    error={error}
                />
            </div>

            <div className="sidebar-footer">
                <button type="button" onClick={onLogout} className="sidebar-logout-btn">
                    <FaSignOutAlt />
                    <span>Cerrar Sesión</span>
                </button>
            </div>
        </div>
    );
}
