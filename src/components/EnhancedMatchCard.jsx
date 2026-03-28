import React, { useState } from 'react';
import ChampionIcon from './ChampionIcon';
import ItemsDisplay from './ItemsDisplay';
import { chartColors } from './charts/chartTheme';
import { calculateMatchStats, getPerformanceColor, getPerformanceLabel } from '../services/matchStats';

// Helper functions
const getSummonerSpellImage = (spellId) => {
    const spells = {
        1: 'SummonerBoost', 3: 'SummonerExhaust', 4: 'SummonerFlash',
        6: 'SummonerHaste', 7: 'SummonerHeal', 11: 'SummonerSmite',
        12: 'SummonerTeleport', 13: 'SummonerMana', 14: 'SummonerDot',
        21: 'SummonerBarrier', 32: 'SummonerSnowball'
    };
    return spells[spellId] ? `${spells[spellId]}.png` : 'SummonerFlash.png';
};

const getRunePath = (runeId) => {
    // Precision keystones
    if ([8005, 8008, 8021, 8010].includes(runeId)) return '7201_Precision/Keystones';
    // Domination keystones  
    if ([8112, 8124, 8128, 9923, 8143].includes(runeId)) return '7200_Domination/Keystones';
    // Sorcery keystones
    if ([8214, 8229, 8230].includes(runeId)) return '7202_Sorcery/Keystones';
    // Resolve keystones
    if ([8437, 8439, 8465].includes(runeId)) return '7204_Resolve/Keystones';
    // Inspiration keystones
    if ([8351, 8360, 8369].includes(runeId)) return '7203_Whimsy/Keystones';

    return null; // Return null if no match
};

const StatItem = React.memo(({ label, value, color, icon }) => (
    <div
        style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '3px 6px', borderRadius: '4px', marginBottom: '2px',
            transition: 'background 0.1s'
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
    >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ color: color, display: 'flex', opacity: 0.9, width: '14px', justifyContent: 'center' }}>{icon}</div>
            <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: '500' }}>{label}</div>
        </div>
        <div style={{ fontSize: '11px', fontWeight: '700', color: '#e2e8f0', fontFamily: '"Roboto Mono", monospace', letterSpacing: '-0.5px' }}>{value}</div>
    </div>
));

const PlayerRow = React.memo(({ participant, isYou, rankInfo }) => {
    const kda = participant.deaths === 0 ? 'Perfect' : ((participant.kills + participant.assists) / participant.deaths).toFixed(1);

    const totalDamage = participant.physicalDamageDealtToChampions +
        participant.magicDamageDealtToChampions +
        participant.trueDamageDealtToChampions;

    const physicalPercent = totalDamage > 0 ? (participant.physicalDamageDealtToChampions / totalDamage) * 100 : 0;
    const magicPercent = totalDamage > 0 ? (participant.magicDamageDealtToChampions / totalDamage) * 100 : 0;
    const truePercent = totalDamage > 0 ? (participant.trueDamageDealtToChampions / totalDamage) * 100 : 0;

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '4px 8px',
            background: isYou ? 'rgba(139, 92, 246, 0.12)' : 'rgba(22, 27, 34, 0.4)',
            // REMOVED borderLeft - using absolute strip instead
            border: '1px solid #30363d',
            borderRadius: '4px',
            marginBottom: '2px',
            transition: 'all 0.2s',
            height: '42px',
            position: 'relative', // For absolute strip
            overflow: 'hidden'    // Contain the strip
        }}
            onMouseEnter={(e) => {
                e.currentTarget.style.background = isYou ? 'rgba(139, 92, 246, 0.18)' : 'rgba(30, 41, 59, 0.4)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.background = isYou ? 'rgba(139, 92, 246, 0.12)' : 'rgba(22, 27, 34, 0.4)';
            }}
        >
            {/* Status Strip (Replacing Border) */}
            <div
                className={rankInfo?.isMVP ? 'shiny-strip' : ''}
                style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: '4px',
                    // Fallback colors for non-MVP
                    background: rankInfo?.isMVP ? undefined : (isYou ? '#8b5cf6' : 'transparent'),
                    borderRadius: '4px 0 0 4px',
                    zIndex: 2
                }}
            />
            {/* Rank Column - Moved to Start */}
            <div style={{ width: '28px', display: 'flex', justifyContent: 'center', marginRight: '4px' }}>
                <div className={rankInfo?.isMVP ? 'shiny-badge' : ''} style={{
                    fontSize: '9px', fontWeight: '900',
                    color: rankInfo?.isMVP ? '#ffffff' : (rankInfo?.isACE ? '#8b5cf6' : (rankInfo?.isLVP ? '#ef4444' : (rankInfo?.rank <= 2 ? '#3b82f6' : '#64748b'))),
                    background: rankInfo?.isMVP ? undefined : (rankInfo?.isACE ? 'rgba(139, 92, 246, 0.1)' : (rankInfo?.isLVP ? 'rgba(239, 68, 68, 0.1)' : 'transparent')),
                    padding: '1px 4px', borderRadius: '3px', minWidth: '22px', textAlign: 'center',
                    border: rankInfo?.isMVP ? undefined : '1px solid transparent',
                    position: 'relative', overflow: 'hidden'
                }}>
                    {rankInfo?.isMVP ? 'MVP' : (rankInfo?.isACE ? 'ACE' : (rankInfo?.isLVP ? 'BOT' : rankInfo?.rank))}
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flex: 1, minWidth: 0 }}> {/* 8 -> 4 */}
                <div style={{ position: 'relative' }}>
                    <ChampionIcon championId={participant.championId} championName={participant.championName} size={32} />
                    <div style={{
                        position: 'absolute', bottom: '-2px', right: '-2px',
                        background: '#1e293b', fontSize: '9px', fontWeight: '800',
                        padding: '0 3px', borderRadius: '3px',
                        border: '1px solid #334155', color: '#e2e8f0', lineHeight: 1
                    }}>
                        {participant.champLevel}
                    </div>
                </div>

                {/* Spells moved here */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                    <img
                        src={`https://ddragon.leagueoflegends.com/cdn/14.1.1/img/spell/${getSummonerSpellImage(participant.summoner1Id)}`}
                        alt="S1"
                        style={{ width: '14px', height: '14px', borderRadius: '2px' }}
                        onError={(e) => e.target.style.display = 'none'}
                    />
                    <img
                        src={`https://ddragon.leagueoflegends.com/cdn/14.1.1/img/spell/${getSummonerSpellImage(participant.summoner2Id)}`}
                        alt="S2"
                        style={{ width: '14px', height: '14px', borderRadius: '2px' }}
                        onError={(e) => e.target.style.display = 'none'}
                    />
                </div>

                <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{
                        fontWeight: '700', color: isYou ? '#a78bfa' : '#e2e8f0',
                        fontSize: '11px', overflow: 'hidden',
                        textOverflow: 'ellipsis', whiteSpace: 'nowrap', lineHeight: 1.2
                    }}>
                        {participant.riotIdGameName || participant.summonerName}
                    </div>
                </div>
            </div>

            <div style={{ textAlign: 'center', width: '60px' }}> {/* Compact KDA 65->60 */}
                <div style={{ marginBottom: '0px' }}>
                    <span style={{ fontSize: '11px', fontWeight: '800', color: '#e2e8f0', fontFamily: '"Roboto Mono", monospace', letterSpacing: '-0.5px' }}>
                        <span style={{ color: '#10b981' }}>{participant.kills}</span>/
                        <span style={{ color: '#ef4444' }}>{participant.deaths}</span>/
                        <span style={{ color: '#3b82f6' }}>{participant.assists}</span>
                    </span>
                </div>
            </div>

            <div style={{ textAlign: 'center', width: '30px' }}> {/* CS 35->30 */}
                <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: '600' }}>
                    {participant.totalMinionsKilled + participant.neutralMinionsKilled}
                </div>
            </div>

            <div style={{ textAlign: 'center', width: '40px' }}> {/* Gold 45->40 */}
                <div style={{ color: '#f59e0b', fontWeight: '700', fontSize: '11px', fontFamily: '"Roboto Mono", monospace', letterSpacing: '-0.5px' }}>
                    {(participant.goldEarned / 1000).toFixed(1) + 'k'}
                </div>
            </div>

            <div style={{ width: '72px', display: 'flex', justifyContent: 'flex-end' }}> {/* Items 108->72 */}
                <ItemsDisplay items={[
                    participant.item0, participant.item1, participant.item2,
                    participant.item3, participant.item4, participant.item5, participant.item6
                ]} size={14} variant="grid" />
            </div>

        </div>
    );
});




const StatBadge = React.memo(({ label, value, color = '#8b949e', icon }) => (
    <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2px',
        padding: '6px 4px',
        background: `linear-gradient(180deg, ${color}08, ${color}04)`,
        border: `1px solid ${color}20`,
        borderRadius: '6px',
        width: '85px',
        height: '58px',
        transition: 'all 0.2s ease',
        flex: '0 0 auto'
    }}
        onMouseEnter={(e) => {
            e.currentTarget.style.background = `${color}15`;
            e.currentTarget.style.borderColor = `${color}40`;
            e.currentTarget.style.transform = 'translateY(-1px)';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.background = `linear-gradient(180deg, ${color}08, ${color}04)`;
            e.currentTarget.style.borderColor = `${color}20`;
            e.currentTarget.style.transform = 'translateY(0)';
        }}
    >
        {icon && (
            <div style={{
                marginBottom: '1px',
                color: color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: 0.9
            }}>
                {icon}
            </div>
        )}
        <div style={{
            fontSize: '13px',
            fontWeight: '800',
            color: '#e2e8f0',
            lineHeight: '1',
            letterSpacing: '-0.2px'
        }}>
            {value}
        </div>
        <div style={{
            fontSize: '8px',
            color: '#94a3b8',
            textTransform: 'uppercase',
            letterSpacing: '0.4px',
            fontWeight: '600',
            textAlign: 'center',
            lineHeight: '1.1',
            width: '100%',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
        }}>
            {label}
        </div>
    </div>
));

const QUEUE_TYPES = {
    420: 'Ranked Solo',
    440: 'Ranked Flex',
    450: 'ARAM',
    400: 'Normal Draft',
    430: 'Blind Pick',
    1900: 'URF',
    1700: 'Arena'
};

const ROLE_NAMES = {
    'TOP': 'Top',
    'JUNGLE': 'Jungle',
    'MIDDLE': 'Mid',
    'BOTTOM': 'ADC',
    'UTILITY': 'Support'
};

const DAGON_VERSION = '15.24.1';

const EnhancedMatchCardContent = ({ match, puuid, participant, stats, rankMap }) => {
    const [expanded, setExpanded] = useState(false);

    const {
        championName, championId, kills, deaths, assists,
        totalMinionsKilled, neutralMinionsKilled, goldEarned,
        totalDamageDealtToChampions, visionScore, champLevel, win,
        item0, item1, item2, item3, item4, item5, item6, teamId
    } = participant;

    const items = [item0, item1, item2, item3, item4, item5, item6];
    const cs = totalMinionsKilled + neutralMinionsKilled;
    const gameDuration = match.info.gameDuration;
    const durationMinutes = Math.floor(gameDuration / 60);
    const kda = deaths === 0 ? 'Perfect' : ((kills + assists) / deaths).toFixed(2);

    const getKDAColor = () => {
        if (kda === 'Perfect') return chartColors.gold;
        const kdaNum = parseFloat(kda);
        if (kdaNum >= 5) return chartColors.gold;
        if (kdaNum >= 3) return chartColors.success;
        if (kdaNum >= 2) return chartColors.primary;
        return chartColors.danger;
    };

    const getTimeAgo = (timestamp) => {
        const now = Date.now();
        const diff = now - timestamp;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor(diff / (1000 * 60));
        if (days > 0) return `${days}d`;
        if (hours > 0) return `${hours}h`;
        return `${minutes}m`;
    };

    const yourTeam = match.info.participants.filter(p => p.teamId === teamId);
    const enemyTeam = match.info.participants.filter(p => p.teamId !== teamId);
    const performanceColor = getPerformanceColor(stats.performanceRating);
    const performanceLabel = getPerformanceLabel(stats.performanceRating);

    // Context Info
    const queueName = QUEUE_TYPES[match.info.queueId] || 'Normal';
    const roleName = ROLE_NAMES[participant.teamPosition] || (match.info.queueId === 450 ? 'ARAM' : 'Flex');
    const keystoneId = participant.perks?.styles?.[0]?.selections?.[0]?.perkId;
    const keystonePath = getRunePath(keystoneId);
    const subStyleId = participant.perks?.styles?.[1]?.style;
    const subStyleIcon = {
        8000: '7201_Precision', 8100: '7200_Domination', 8200: '7202_Sorcery',
        8300: '7203_Whimsy', 8400: '7204_Resolve'
    }[subStyleId];

    const myRank = rankMap?.[puuid]?.rank;
    const isMVP = rankMap?.[puuid]?.isMVP;
    const isACE = rankMap?.[puuid]?.isACE;

    const rankInfo = React.useMemo(() => {
        if (isMVP) return { label: 'MVP', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' };
        if (isACE) return { label: 'ACE', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.1)' };

        let color = '#64748b';
        let bg = 'transparent';

        if (myRank <= 2) { color = '#3b82f6'; bg = 'rgba(59, 130, 246, 0.1)'; }
        else if (myRank <= 5) { color = '#10b981'; }

        let suffix = 'th';
        if (myRank === 1) suffix = 'st';
        else if (myRank === 2) suffix = 'nd';
        else if (myRank === 3) suffix = 'rd';

        return { label: myRank, suffix, color, bg };
    }, [isMVP, isACE, myRank]);

    return (
        <div
            className={isMVP ? 'shiny-card' : ''}
            style={{
                display: 'flex',
                flexDirection: 'column',
                marginBottom: '8px',
                background: '#1a1c23',
                borderRadius: '8px',
                transition: 'all 0.2s ease',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'visible', // Changed to visible
                border: '1px solid rgba(255,255,255,0.03)'
            }}
            onClick={() => setExpanded(!expanded)}
        >
            {/* Status Strip */}
            <div
                className={isMVP ? 'shiny-strip' : ''}
                style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: '4px',
                    background: isMVP ? undefined : (win ? '#5383E8' : '#E84057'),
                    zIndex: 2,
                    borderRadius: '8px 0 0 8px'
                }}
            />

            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                padding: '12px 16px',
                gap: '20px',
                minHeight: '80px'
            }}>
                {/* 0. Rank & Meta */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: '120px' }}>
                    <div style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                        background: isMVP ? undefined : rankInfo.bg,
                        borderRadius: '6px', width: '36px', height: '36px',
                        border: isMVP ? undefined : '1px solid rgba(255,255,255,0.05)'
                    }}>
                        <div style={{ fontSize: '13px', fontWeight: '900', color: rankInfo.color }}>
                            {rankInfo.label}
                        </div>
                    </div>
                    <div>
                        <div style={{ fontSize: '11px', fontWeight: '800', color: win ? '#5383E8' : '#E84057', textTransform: 'uppercase' }}>
                            {queueName}
                        </div>
                        <div style={{ fontSize: '10px', color: '#8b949e' }}>
                            {getTimeAgo(match.info.gameEndTimestamp)}
                        </div>
                    </div>
                </div>

                {/* 1. Champion & Spells */}
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <div style={{ position: 'relative' }}>
                        <ChampionIcon championId={championId} championName={championName} size={44} />
                        <div style={{
                            position: 'absolute', bottom: '-2px', right: '-2px',
                            background: '#20232b', border: '1px solid #313642',
                            width: '18px', height: '18px', borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '10px', fontWeight: '800', color: '#fff'
                        }}>
                            {champLevel}
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <div style={{ display: 'flex', gap: '2px' }}>
                            <img src={`https://ddragon.leagueoflegends.com/cdn/${DAGON_VERSION}/img/spell/${getSummonerSpellImage(participant.summoner1Id)}`}
                                alt="" style={{ width: '20px', height: '20px', borderRadius: '3px' }} onError={e => e.target.style.opacity = 0} />
                            <img src={`https://ddragon.leagueoflegends.com/cdn/${DAGON_VERSION}/img/spell/${getSummonerSpellImage(participant.summoner2Id)}`}
                                alt="" style={{ width: '20px', height: '20px', borderRadius: '3px' }} onError={e => e.target.style.opacity = 0} />
                        </div>
                        <div style={{ display: 'flex', gap: '2px' }}>
                            {keystonePath && <img src={`https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/${keystonePath}`}
                                alt="" style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#000' }} />}
                            {subStyleIcon && <img src={`https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/${subStyleIcon}.png`}
                                alt="" style={{ width: '20px', height: '20px', borderRadius: '50%', padding: '2px', background: '#000' }} />}
                        </div>
                    </div>
                </div>

                {/* 2. KDA & Result */}
                <div style={{ flex: '1', minWidth: '100px' }}>
                    <div style={{ fontSize: '16px', fontWeight: '800', color: '#fff', letterSpacing: '0.5px' }}>
                        {kills} / <span style={{ color: '#E84057' }}>{deaths}</span> / {assists}
                    </div>
                    <div style={{ fontSize: '11px', color: '#9aa4af', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontWeight: '800', color: getKDAColor() }}>{kda} KDA</span>
                        <span style={{ opacity: 0.5 }}>•</span>
                        <span style={{ color: win ? '#5383E8' : '#E84057', fontWeight: '700' }}>{win ? 'Victoria' : 'Derrota'}</span>
                    </div>
                </div>

                {/* 3. Items */}
                <div style={{ display: 'flex', alignItems: 'center', minWidth: '180px' }}>
                    <ItemsDisplay items={items} size={28} />
                </div>

                {/* 4. Score */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 10px', borderLeft: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ fontSize: '20px', fontWeight: '900', color: performanceColor, lineHeight: 1 }}>{stats.mvpScore}</div>
                    <div style={{ fontSize: '10px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '700' }}>{performanceLabel}</div>
                </div>

                {/* 5. Arrow */}
                <div style={{
                    width: '24px', height: '24px', borderRadius: '6px',
                    background: expanded ? 'rgba(255,255,255,0.05)' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#8b949e', fontSize: '12px'
                }}>
                    {expanded ? '▲' : '▼'}
                </div>
            </div>

            {expanded && (
                <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #30363d30' }}> {/* Reduced margin/padding, softer border */}
                    <div style={{ marginBottom: '16px' }}>

                        {/* Team Objectives Summary - Compact & Clean */}
                        {(() => {
                            const team = match.info.teams.find(t => t.teamId === participant.teamId);
                            if (!team) return null;
                            const o = team.objectives;

                            const ObjIcon = ({ count, icon, color, title }) => (
                                <div title={title} style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'default' }}>
                                    <div style={{ color: color, display: 'flex', width: '14px', justifyContent: 'center' }}>{icon}</div>
                                    <span style={{ fontSize: '12px', fontWeight: '800', color: '#e2e8f0', fontFamily: '"Roboto Mono", monospace' }}>{count}</span>
                                </div>
                            );

                            return (
                                <div style={{ marginBottom: '16px' }}>
                                    {/* Header - No Lines, Smaller */}
                                    <div style={{
                                        fontSize: '11px',
                                        fontWeight: '700',
                                        color: '#94a3b8',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        textAlign: 'center',
                                        marginBottom: '8px'
                                    }}>
                                        Estadísticas Detalladas de Equipo
                                    </div>

                                    <div style={{
                                        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', // Reduced gap 24->16
                                        padding: '6px 16px', // Added horizontal padding
                                        background: 'rgba(22, 27, 34, 0.4)', borderRadius: '20px', // More rounded
                                        border: '1px solid #30363d',
                                        width: 'fit-content', margin: '0 auto' // Center and fit
                                    }}>
                                        <ObjIcon title="Torres Destruidas" count={o.tower?.kills || 0} color="#fbbf24" icon={<svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><path d="M11 2h2v4h-2zm0 14h2v6h-2zm-3-4h8v2H8zm-4 4h16v6H4zm0-10h16v4H4zm2 2h2v2H6zm10 0h2v2h-2z" /></svg>} />
                                        <ObjIcon title="Barones Nashor" count={o.baron?.kills || 0} color="#c084fc" icon={<svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" /></svg>} />
                                        <ObjIcon title="Dragones" count={o.dragon?.kills || 0} color="#f97316" icon={<svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><path d="M12 2L2 22h20L12 2zm0 3.5L18.5 20h-13L12 5.5z" /></svg>} />
                                        <ObjIcon title="Void Grubs" count={o.horde?.kills || 0} color="#a855f7" icon={<svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><circle cx="12" cy="12" r="8" /></svg>} />
                                        <ObjIcon title="Heraldos de la Grieta" count={o.riftHerald?.kills || 0} color="#e8b5eb" icon={<svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><path d="M12 2L2 12l10 10 10-10L12 2zm0 16l-6-6 6-6 6 6-6 6z" /></svg>} />
                                    </div>
                                </div>
                            );
                        })()}

                        {/* Stats Grid Layout - Fully Responsive */}
                        {/* Stats Sections Layout - Minimalist Data Grid */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                            gap: '24px',
                            background: '#161b22', // Very subtle bg for contrast against main card
                            padding: '16px',
                            borderRadius: '8px',
                            border: '1px solid #30363d'
                        }}>
                            {/* Combat Stats Section */}
                            <div>
                                <div style={{
                                    fontSize: '10px', fontWeight: '800', color: '#64748b',
                                    textTransform: 'uppercase', letterSpacing: '1px',
                                    marginBottom: '12px', paddingBottom: '6px',
                                    borderBottom: '1px solid #30363d'
                                }}>
                                    COMBATE
                                </div>
                                <div>
                                    <StatItem label="Damage/min" value={stats.damagePerMin} color="#ef4444"
                                        icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M14.5 13.5h2.13l-1.07-6C15.5 7.5 14 6 12.5 7.5L12 8l-.5-.5C10 6 8.5 7.5 8.44 7.5l-1.07 6H9.5c.55 0 1 .45 1 1s-.45 1-1 1H7c-.55 0-1-.45-1-1H3.5l1.43-8.05c.14-.82.87-1.45 1.7-1.45h10.74c.83 0 1.56.63 1.7 1.45L20.5 13.5h-2.5c-.55 0-1-.45-1-1s.45-1 1-1z" /></svg>}
                                    />
                                    <StatItem label="DMG/Gold" value={stats.damagePerGold} color="#f59e0b"
                                        icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.15-1.46-3.27-3.4h1.96c.1 1.05.69 1.64 1.83 1.64.93 0 1.65-.55 1.65-1.33 0-.95-.8-1.43-2.63-1.89-1.87-.46-2.96-1.5-2.96-3.25 0-1.67 1.3-2.9 3.13-3.23V5h2.67v1.9c1.71.35 2.96 1.5 3.05 3.19H14.2c-.09-1-.53-1.61-1.46-1.61-.83 0-1.42.49-1.42 1.25 0 .91.79 1.36 2.56 1.79 1.98.48 3.03 1.54 3.03 3.37 0 1.77-1.39 3.07-3.5 3.39z" /></svg>}
                                    />
                                    <StatItem label="Gold Share" value={`${stats.goldShare}%`} color="#f59e0b"
                                        icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M11 2v20c-5.07-.5-9-4.79-9-10s3.93-9.5 9-10zm2 0v5h5v5h5c0-5.25-3.92-9.58-9-9.92zM13 9v5h5c0-2.5-1.67-4.62-4-4.92z" /></svg>}
                                    />
                                    <StatItem label="KP" value={`${stats.killParticipation}%`} color="#ef4444"
                                        icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M7 11h2v2H7zm0 4h2v2H7zm4-4h2v2h-2zm0 4h2v2h-2zm4-4h2v2h-2zm0 4h2v2h-2z" /></svg>} // Placeholder icon
                                    />
                                </div>
                            </div>

                            {/* Objectives Section */}
                            <div>
                                <div style={{
                                    fontSize: '10px', fontWeight: '800', color: '#64748b',
                                    textTransform: 'uppercase', letterSpacing: '1px',
                                    marginBottom: '12px', paddingBottom: '6px',
                                    borderBottom: '1px solid #30363d'
                                }}>
                                    OBJETIVOS
                                </div>

                                {/* Team Objectives Row */}
                                {(() => {
                                    const team = match.info.teams.find(t => t.teamId === participant.teamId);
                                    if (!team) return null;
                                    const o = team.objectives;

                                    const ObjIcon = ({ count, icon, color }) => (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                                            <span style={{ fontSize: '11px', fontWeight: '800', color: '#e2e8f0', fontFamily: '"Roboto Mono", monospace' }}>{count}</span>
                                            <div style={{ color: color, display: 'flex', width: '12px', justifyContent: 'center' }}>{icon}</div>
                                        </div>
                                    );

                                    return (
                                        <div style={{
                                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                            marginBottom: '8px', padding: '4px 6px',
                                            background: 'rgba(255, 255, 255, 0.03)', borderRadius: '4px'
                                        }}>
                                            <ObjIcon count={o.tower?.kills || 0} color="#fbbf24" icon={<svg viewBox="0 0 24 24" fill="currentColor" width="10" height="10"><path d="M11 2h2v4h-2zm0 14h2v6h-2zm-3-4h8v2H8zm-4 4h16v6H4zm0-10h16v4H4zm2 2h2v2H6zm10 0h2v2h-2z" /></svg>} />
                                            <ObjIcon count={o.baron?.kills || 0} color="#c084fc" icon={<svg viewBox="0 0 24 24" fill="currentColor" width="10" height="10"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" /></svg>} />
                                            <ObjIcon count={o.dragon?.kills || 0} color="#f97316" icon={<svg viewBox="0 0 24 24" fill="currentColor" width="10" height="10"><path d="M12 2L2 22h20L12 2zm0 3.5L18.5 20h-13L12 5.5z" /></svg>} />
                                            <ObjIcon count={o.horde?.kills || 0} color="#a855f7" icon={<svg viewBox="0 0 24 24" fill="currentColor" width="10" height="10"><circle cx="12" cy="12" r="8" /></svg>} />
                                            <ObjIcon count={o.riftHerald?.kills || 0} color="#e8b5eb" icon={<svg viewBox="0 0 24 24" fill="currentColor" width="10" height="10"><path d="M12 2L2 12l10 10 10-10L12 2zm0 16l-6-6 6-6 6 6-6 6z" /></svg>} />
                                        </div>
                                    );
                                })()}
                                <div>
                                    <StatItem label="Turret Dmg" value={(stats.turretDamage / 1000).toFixed(1) + 'k'} color="#f59e0b"
                                        icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm6 9l-4-2H8l-2 2H5v-1l4-2h4l4 2v1h-3z" /></svg>}
                                    />
                                    <StatItem label="Obj Dmg" value={(stats.objectiveDamage / 1000).toFixed(1) + 'k'} color="#f59e0b"
                                        icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" /></svg>}
                                    />
                                    <StatItem label="CS/min" value={stats.csPerMin} color="#a78bfa"
                                        icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 6.98 1.28l-1.42 1.42L5 8.16V19c0 1.1.9 2 2 2h7.84L21 14.86c.39-.39.39-1.02-.01-1.41l-.42-.42z" /></svg>}
                                    />
                                </div>
                            </div>

                            {/* Vision Section */}
                            <div>
                                <div style={{
                                    fontSize: '10px', fontWeight: '800', color: '#64748b',
                                    textTransform: 'uppercase', letterSpacing: '1px',
                                    marginBottom: '12px', paddingBottom: '6px',
                                    borderBottom: '1px solid #30363d'
                                }}>
                                    VISIÓN
                                </div>
                                <div>
                                    <StatItem label="Wards Placed" value={stats.wardsPlaced} color="#8b5cf6"
                                        icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-1.34-3-3-3z" /></svg>}
                                    />
                                    <StatItem label="Control Wards" value={stats.controlWardsBought} color="#a78bfa"
                                        icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>}
                                    />
                                    <StatItem label="Wards Killed" value={stats.wardsDestroyed} color="#ec4899"
                                        icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" /></svg>}
                                    />
                                </div>
                            </div>

                            {/* Defense & Distribution Section */}
                            <div>
                                <div style={{
                                    fontSize: '10px', fontWeight: '800', color: '#64748b',
                                    textTransform: 'uppercase', letterSpacing: '1px',
                                    marginBottom: '12px', paddingBottom: '6px',
                                    borderBottom: '1px solid #30363d'
                                }}>
                                    DISTRIBUCIÓN
                                </div>
                                <div>
                                    <StatItem label="Dmg Taken/m" value={stats.damageTakenPerMin} color="#10b981"
                                        icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm0 13c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" /></svg>}
                                    />
                                    <StatItem label="Physical Dmg" value={(participant.physicalDamageDealtToChampions / 1000).toFixed(1) + 'k'} color="#f97316"
                                        icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" /></svg>}
                                    />
                                    <StatItem label="Magic Dmg" value={(participant.magicDamageDealtToChampions / 1000).toFixed(1) + 'k'} color="#3b82f6"
                                        icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M7.5 5.6L10 7 8.6 4.5 10 2 7.5 3.4 5 2l1.4 2.5L5 7z" /></svg>}
                                    />
                                    <StatItem label="True Dmg" value={(participant.trueDamageDealtToChampions / 1000).toFixed(1) + 'k'} color="#94a3b8"
                                        icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2v11h3v9l7-12h-4l4-8z" /></svg>}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '16px', marginTop: '16px' }}>
                        {/* Your Team (or Blue if spectator) */}
                        <div>
                            <div style={{
                                fontSize: '11px', fontWeight: '800',
                                color: teamId === 100 ? '#3b82f6' : '#ef4444',
                                textTransform: 'uppercase', letterSpacing: '0.5px',
                                marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px',
                                borderBottom: `1px solid ${teamId === 100 ? '#1e3a8a' : '#7f1d1d'}`,
                                paddingBottom: '4px'
                            }}>
                                <div>{teamId === 100 ? '🔵 Equipo Azul' : '🔴 Equipo Rojo'}</div>
                                {win && <div style={{ color: chartColors.win, fontSize: '10px' }}>(VICTORIA)</div>}
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                {yourTeam.map(p => (
                                    <PlayerRow key={p.puuid} participant={p} isYou={p.puuid === puuid} rankInfo={rankMap[p.puuid]} />
                                ))}
                            </div>
                        </div>

                        {/* Enemy Team (or Red if spectator) */}
                        <div>
                            <div style={{
                                fontSize: '11px', fontWeight: '800',
                                color: teamId !== 100 ? '#3b82f6' : '#ef4444',
                                textTransform: 'uppercase', letterSpacing: '0.5px',
                                marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px',
                                borderBottom: `1px solid ${teamId !== 100 ? '#1e3a8a' : '#7f1d1d'}`,
                                paddingBottom: '4px'
                            }}>
                                <div>{teamId !== 100 ? '🔵 Equipo Azul' : '🔴 Equipo Rojo'}</div>
                                {!win && <div style={{ color: chartColors.win, fontSize: '10px' }}>(VICTORIA)</div>}
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                {enemyTeam.map(p => (
                                    <PlayerRow key={p.puuid} participant={p} isYou={false} rankInfo={rankMap[p.puuid]} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const EnhancedMatchCard = React.memo(({ match, puuid }) => {
    if (!match || !match.info) return null;

    const participant = match.info.participants.find(p => p.puuid === puuid);
    if (!participant) return null;

    const stats = match.enrichedStats || calculateMatchStats(participant, match.info.participants, match.info.gameDuration);
    const rankMap = match.rankMap;

    return <EnhancedMatchCardContent match={match} puuid={puuid} participant={participant} stats={stats} rankMap={rankMap} />;
});

export default EnhancedMatchCard;
