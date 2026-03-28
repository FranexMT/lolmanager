'use client';

import React, { useState, useEffect } from 'react';
import { FaSyncAlt, FaTrash } from 'react-icons/fa';
import { getRankEmblem, getDecayStatus } from '../lib/decayUtils';

const DDragon_VERSION = '15.24.1';

export default function AccountCard({
    summoner,
    leagues = [],
    lastRankedDate,
    rankMatches = [],
    ladderRank,
    toNextTier,
    onDelete,
    onRefresh,
    isRefreshing = false
}) {
    const soloQ = leagues.find(l => l.queueType === 'RANKED_SOLO_5x5');
    const iconUrl = `https://ddragon.leagueoflegends.com/cdn/${DDragon_VERSION}/img/profileicon/${summoner.profileIconId}.png`;
    const emblemUrl = getRankEmblem(soloQ?.tier);

    const [liveDecayStatus, setLiveDecayStatus] = useState(null);

    useEffect(() => {
        if (!soloQ) return;
        const updateDecayStatus = () => {
            const status = getDecayStatus(soloQ.tier, rankMatches, lastRankedDate);
            setLiveDecayStatus(status);
        };
        updateDecayStatus();
        const interval = setInterval(updateDecayStatus, 1000);
        return () => clearInterval(interval);
    }, [soloQ, rankMatches, lastRankedDate]);

    const winRate = soloQ ? Math.round((soloQ.wins / (soloQ.wins + soloQ.losses)) * 100) : 0;

    return (
        <div
            className="account-card-container"
            role="article"
            aria-label={`Cuenta de ${summoner.name} #${summoner.tagLine}`}
        >
            {soloQ && (
                <img
                    src={emblemUrl}
                    alt=""
                    className="account-card-emblem-bg"
                    aria-hidden="true"
                />
            )}

            <div className="account-header">
                <div className="profile-section">
                    <div className="profile-icon-wrapper">
                        <img
                            src={iconUrl}
                            alt={`Icono de perfil de ${summoner.name}`}
                            className="profile-icon-img"
                        />
                        <div className="level-badge">
                            {summoner.summonerLevel}
                        </div>
                    </div>
                    <div>
                        <h3 className="account-name-text">
                            {summoner.name}
                        </h3>
                        <span className="account-tag-text">#{summoner.tagLine}</span>
                    </div>
                </div>

                <div className="action-buttons">
                    <button
                        onClick={onRefresh}
                        disabled={isRefreshing}
                        className="icon-btn"
                        aria-label={`Actualizar datos de ${summoner.name}`}
                    >
                        <FaSyncAlt size={14} className={isRefreshing ? 'animate-spin' : ''} />
                    </button>
                    <button
                        onClick={onDelete}
                        disabled={isRefreshing}
                        className="icon-btn delete"
                        aria-label={`Eliminar cuenta de ${summoner.name}`}
                    >
                        <FaTrash size={14} />
                    </button>
                </div>
            </div>

            <div className="account-card-body">
                {soloQ ? (
                    <div className="account-card-rank-block">
                        <div className="account-card-rank-row">
                            <div className="account-card-rank-left">
                                <div className="account-card-emblem-wrap">
                                    <img src={emblemUrl} alt={soloQ.tier} className="account-card-emblem-img" />
                                </div>
                                <div>
                                    <div className="account-card-tier-text">
                                        {soloQ.tier} {soloQ.rank}
                                    </div>
                                    <div className="account-card-queue-label">Solo Queue</div>
                                </div>
                            </div>
                            <div className="account-card-rank-right">
                                <div className="account-card-lp-text">{soloQ.leaguePoints} LP</div>
                                <div className={`account-card-wr-text ${winRate >= 50 ? 'win' : 'loss'}`}>
                                    {winRate}% WR ({soloQ.wins + soloQ.losses})
                                </div>
                            </div>
                        </div>

                        {(ladderRank != null) && (
                            <div className="account-card-apex-badge">
                                <span>Rank #{ladderRank}</span>
                                {toNextTier && <span className="account-card-to-next">{toNextTier}</span>}
                            </div>
                        )}

                        {liveDecayStatus && (
                            <div
                                className="account-card-decay-block"
                                style={{
                                    background: `${liveDecayStatus.color}10`,
                                    borderColor: `${liveDecayStatus.color}20`
                                }}
                            >
                                <div
                                    className="account-card-decay-dot"
                                    style={{
                                        background: liveDecayStatus.color,
                                        boxShadow: `0 0 12px ${liveDecayStatus.color}`,
                                        animation: liveDecayStatus.color === '#e84057' ? 'pulse 1.5s infinite' : 'none'
                                    }}
                                />
                                <div className="account-card-decay-content">
                                    <div className="account-card-decay-label">Tiempo de Decay</div>
                                    <div className="account-card-decay-value" style={{ color: liveDecayStatus.color }}>
                                        {liveDecayStatus.label}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="account-card-no-ranked">
                        Sin datos de Ranked Solo
                    </div>
                )}
            </div>
        </div>
    );
}
