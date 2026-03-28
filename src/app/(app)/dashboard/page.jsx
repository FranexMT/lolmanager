'use client';

import React, { useState, useMemo, useEffect } from 'react';
import MatchHistory from '../../../components/MatchHistory';
import { useToast } from '../../../components/Toast';
import AccountCard from '../../../components/AccountCard';
import { useApp } from '../../../context/AppContext';
import { getAccountData } from '../../../hooks/useAccountData';

const SORT_STORAGE_KEY = 'lol-accounts-sort';
const SORT_OPTIONS = [
    { value: 'name', label: 'Nombre' },
    { value: 'lp', label: 'LP (SoloQ)' },
    { value: 'level', label: 'Nivel' },
    { value: 'lastGame', label: 'Última partida' }
];

function getSortKey(acc) {
    const soloQ = acc.leagues?.find(l => l.queueType === 'RANKED_SOLO_5x5');
    return soloQ?.leaguePoints ?? 0;
}

export default function DashboardPage() {
    const { addToast } = useToast();
    const { apiKey, accounts, updateAccount, removeAccount: contextRemoveAccount } = useApp();
    const [selectedAccount, setSelectedAccount] = useState(null);
    const [refreshingPuuid, setRefreshingPuuid] = useState(null);
    const [filterQuery, setFilterQuery] = useState('');
    const [sortBy, setSortBy] = useState('name');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem(SORT_STORAGE_KEY);
            if (saved && SORT_OPTIONS.some(o => o.value === saved)) setSortBy(saved);
        }
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem(SORT_STORAGE_KEY, sortBy);
        }
    }, [sortBy]);

    const filteredAndSortedAccounts = useMemo(() => {
        let list = accounts;
        if (filterQuery.trim()) {
            const q = filterQuery.trim().toLowerCase();
            list = list.filter(acc => {
                const name = (acc.gameName || '').toLowerCase();
                const tag = (acc.tagLine || '').toLowerCase();
                return name.includes(q) || tag.includes(q) || `${name}#${tag}`.includes(q);
            });
        }
        return [...list].sort((a, b) => {
            switch (sortBy) {
                case 'lp':
                    return getSortKey(b) - getSortKey(a);
                case 'level':
                    return (b.summonerLevel ?? 0) - (a.summonerLevel ?? 0);
                case 'lastGame': {
                    const ta = a.lastRankedDate ?? 0;
                    const tb = b.lastRankedDate ?? 0;
                    return tb - ta;
                }
                case 'name':
                default: {
                    const na = (a.gameName || '').toLowerCase();
                    const nb = (b.gameName || '').toLowerCase();
                    return na.localeCompare(nb);
                }
            }
        });
    }, [accounts, filterQuery, sortBy]);

    const handleRefresh = async (puuid) => {
        const acc = accounts.find(a => a.puuid === puuid);
        if (!acc) return;
        setRefreshingPuuid(puuid);
        try {
            const { summoner, leagues, rankMatches, lastRankedDate, ladderRank, toNextTier } = await getAccountData(
                puuid,
                acc.platform,
                apiKey.trim()
            );
            await updateAccount(puuid, {
                ...summoner,
                leagues,
                rankMatches,
                lastRankedDate,
                ladderRank,
                toNextTier
            });
            addToast('Cuenta actualizada', 'success');
        } catch (err) {
            console.error('Refresh failed', err);
            addToast('Error al actualizar cuenta', 'error');
        } finally {
            setRefreshingPuuid(null);
        }
    };

    const handleRemoveAccount = async (puuid) => {
        await contextRemoveAccount(puuid);
        addToast('Cuenta eliminada', 'info');
        if (selectedAccount?.puuid === puuid) setSelectedAccount(null);
    };

    return (
        <>
            <div className="section-title">
                <span className="section-title-line" />
                Cuentas Guardadas
                <span className="section-title-line" />
            </div>

            {selectedAccount ? (
                <div className="match-history-container">
                    <MatchHistory
                        puuid={selectedAccount.puuid}
                        platform={selectedAccount.platform}
                        apiKey={apiKey.trim()}
                        onClose={() => setSelectedAccount(null)}
                    />
                </div>
            ) : (
                <>
                    {accounts.length > 1 && (
                        <div className="dashboard-toolbar">
                            <label htmlFor="dashboard-filter" className="dashboard-toolbar-label">Filtrar</label>
                            <input
                                id="dashboard-filter"
                                type="search"
                                placeholder="Nombre o tag..."
                                value={filterQuery}
                                onChange={(e) => setFilterQuery(e.target.value)}
                                className="dashboard-filter-input"
                                aria-label="Filtrar cuentas por nombre o tag"
                            />
                            <label htmlFor="dashboard-sort" className="dashboard-toolbar-label">Ordenar por</label>
                            <select
                                id="dashboard-sort"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="dashboard-sort-select"
                                aria-label="Ordenar cuentas"
                            >
                                {SORT_OPTIONS.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>
                    )}
                    <div className="dashboard-grid">
                    {filteredAndSortedAccounts.length > 0 ? (
                        filteredAndSortedAccounts.map(acc => (
                            <div
                                key={acc.puuid}
                                onClick={() => setSelectedAccount(acc)}
                                style={{ cursor: 'pointer' }}
                                role="button"
                                tabIndex={0}
                                aria-label={`Ver detalles de ${acc.gameName}`}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setSelectedAccount(acc);
                                    }
                                }}
                            >
                                <AccountCard
                                    summoner={{
                                        name: acc.gameName,
                                        tagLine: acc.tagLine,
                                        profileIconId: acc.profileIconId,
                                        summonerLevel: acc.summonerLevel
                                    }}
                                    leagues={acc.leagues || []}
                                    lastRankedDate={acc.lastRankedDate}
                                    rankMatches={acc.rankMatches}
                                    ladderRank={acc.ladderRank}
                                    toNextTier={acc.toNextTier}
                                    onDelete={(e) => {
                                        e.stopPropagation();
                                        handleRemoveAccount(acc.puuid);
                                    }}
                                    onRefresh={(e) => {
                                        e.stopPropagation();
                                        handleRefresh(acc.puuid);
                                    }}
                                    isRefreshing={refreshingPuuid === acc.puuid}
                                />
                            </div>
                        ))
                    ) : (
                        <div className="empty-state">
                            <div className="empty-state-icon">📭</div>
                            <div className="empty-state-title">
                                {accounts.length === 0 ? 'No hay cuentas guardadas' : 'Ninguna cuenta coincide con el filtro'}
                            </div>
                            <p className="empty-state-text">
                                {accounts.length === 0 ? 'Agregue una cuenta en la barra lateral para comenzar.' : 'Pruebe otro término de búsqueda.'}
                            </p>
                        </div>
                    )}
                    </div>
                </>
            )}
        </>
    );
}
