import React, { useState, useEffect } from 'react';
import { riotService } from '../services/riotApi';
import { getChampionStats } from '../services/analytics';
import ChampionStatsChart from '../components/charts/ChampionStatsChart';
import StatsCard from '../components/StatsCard';
import ChampionIcon from '../components/ChampionIcon';
import LoadingSpinner from '../components/LoadingSpinner';
import { useToast } from '../components/Toast';
import { chartColors } from '../components/charts/chartTheme';

const ChampionAnalytics = ({ accounts, apiKey }) => {
    const [selectedAccount, setSelectedAccount] = useState(null);
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(false);
    const [championStats, setChampionStats] = useState([]);
    const [matchCount, setMatchCount] = useState(20);
    const [selectedMetric, setSelectedMetric] = useState('winrate');
    const { addToast } = useToast();

    useEffect(() => {
        if (accounts && accounts.length > 0 && !selectedAccount) {
            setSelectedAccount(accounts[0]);
        }
    }, [accounts]);

    useEffect(() => {
        if (selectedAccount) {
            fetchMatches();
        }
    }, [selectedAccount, matchCount]);

    const fetchMatches = async () => {
        if (!selectedAccount) return;

        setLoading(true);
        try {
            const sanitizedKey = apiKey.trim();

            const matchIds = await riotService.getMatches(
                selectedAccount.puuid,
                selectedAccount.platform,
                matchCount,
                sanitizedKey,
                420
            );

            if (!matchIds || matchIds.length === 0) {
                addToast('No se encontraron partidas rankeadas', 'warning');
                setMatches([]);
                setChampionStats([]);
                setLoading(false);
                return;
            }

            const matchDetails = [];
            for (const id of matchIds) {
                try {
                    const match = await riotService.getMatch(id, selectedAccount.platform, sanitizedKey);
                    matchDetails.push(match);
                    await new Promise(resolve => setTimeout(resolve, 250));
                } catch (err) {
                    console.warn(`Failed to fetch match ${id}`, err);
                }
            }

            setMatches(matchDetails);
            const stats = getChampionStats(matchDetails, selectedAccount.puuid);
            setChampionStats(stats);

        } catch (error) {
            console.error('Error fetching matches:', error);
            addToast('Error al cargar partidas', 'error');
        } finally {
            setLoading(false);
        }
    };

    const totalGames = championStats.reduce((sum, c) => sum + c.games, 0);
    const totalWins = championStats.reduce((sum, c) => sum + c.wins, 0);
    const overallWinrate = totalGames > 0 ? Math.round((totalWins / totalGames) * 100) : 0;

    return (
        <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{ marginBottom: '24px' }}>
                <h1 style={{
                    fontSize: '28px',
                    fontWeight: '800',
                    color: '#fff',
                    marginBottom: '8px',
                    letterSpacing: '-0.5px'
                }}>
                    🏆 Análisis por Campeón
                </h1>
                <p style={{ color: '#9e9eb1', fontSize: '14px' }}>
                    Estadísticas detalladas de cada campeón jugado
                </p>
            </div>

            {/* Controls */}
            <div className="panel" style={{ padding: '20px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <select
                        value={selectedAccount?.puuid || ''}
                        onChange={(e) => {
                            const account = accounts.find(a => a.puuid === e.target.value);
                            setSelectedAccount(account);
                        }}
                        style={{
                            background: '#31313c',
                            color: '#fff',
                            padding: '12px 16px',
                            borderRadius: '8px',
                            border: '1px solid #31313c',
                            fontSize: '14px',
                            flex: 1,
                            minWidth: '200px',
                            cursor: 'pointer'
                        }}
                    >
                        {accounts.map(acc => (
                            <option key={acc.puuid} value={acc.puuid}>
                                {acc.gameName}#{acc.tagLine}
                            </option>
                        ))}
                    </select>

                    <select
                        value={matchCount}
                        onChange={(e) => setMatchCount(parseInt(e.target.value))}
                        style={{
                            background: '#31313c',
                            color: '#fff',
                            padding: '12px 16px',
                            borderRadius: '8px',
                            border: '1px solid #31313c',
                            fontSize: '14px',
                            cursor: 'pointer'
                        }}
                    >
                        <option value={10}>Últimas 10 partidas</option>
                        <option value={20}>Últimas 20 partidas</option>
                        <option value={50}>Últimas 50 partidas</option>
                    </select>

                    <button
                        onClick={fetchMatches}
                        disabled={loading}
                        style={{
                            background: chartColors.primary,
                            color: '#fff',
                            padding: '12px 24px',
                            borderRadius: '8px',
                            fontWeight: '600',
                            fontSize: '14px',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            opacity: loading ? 0.6 : 1
                        }}
                    >
                        {loading ? 'Cargando...' : '↻ Actualizar'}
                    </button>
                </div>
            </div>

            {loading && (
                <div style={{ padding: '60px 20px', textAlign: 'center' }}>
                    <LoadingSpinner size="large" text="Cargando partidas..." />
                </div>
            )}

            {!loading && championStats.length > 0 && (
                <>
                    {/* Overview Stats */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '16px',
                        marginBottom: '24px'
                    }}>
                        <StatsCard
                            title="Total Partidas"
                            value={totalGames}
                            subtitle="Rankeadas"
                            icon="🎮"
                            variant="primary"
                        />
                        <StatsCard
                            title="Winrate Global"
                            value={`${overallWinrate}%`}
                            subtitle={`${totalWins}W / ${totalGames - totalWins}L`}
                            icon="📊"
                            variant={overallWinrate >= 50 ? 'success' : 'danger'}
                        />
                        <StatsCard
                            title="Campeones Jugados"
                            value={championStats.length}
                            subtitle="Únicos"
                            icon="🏆"
                            variant="gold"
                        />
                    </div>

                    {/* Metric Selector */}
                    <div className="panel" style={{ padding: '24px', marginBottom: '24px' }}>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '12px',
                                fontWeight: '600',
                                color: '#9e9eb1',
                                marginBottom: '12px',
                                textTransform: 'uppercase'
                            }}>
                                Métrica a Visualizar
                            </label>
                            <select
                                value={selectedMetric}
                                onChange={(e) => setSelectedMetric(e.target.value)}
                                style={{
                                    background: '#31313c',
                                    color: '#fff',
                                    padding: '12px 16px',
                                    borderRadius: '8px',
                                    border: '1px solid #31313c',
                                    fontSize: '14px',
                                    width: '100%',
                                    maxWidth: '300px',
                                    cursor: 'pointer'
                                }}
                            >
                                <option value="winrate">Winrate (%)</option>
                                <option value="games">Partidas Jugadas</option>
                                <option value="avgDamage">Daño Promedio</option>
                                <option value="avgCS">CS Promedio</option>
                                <option value="avgGold">Oro Promedio</option>
                            </select>
                        </div>
                        <ChampionStatsChart
                            data={championStats}
                            dataKey={selectedMetric}
                            height={400}
                            maxItems={15}
                        />
                    </div>

                    {/* Champion List */}
                    <div className="panel" style={{ padding: '24px' }}>
                        <h3 style={{
                            fontSize: '16px',
                            fontWeight: '700',
                            color: '#fff',
                            marginBottom: '20px'
                        }}>
                            Todos los Campeones
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {championStats.map((champ) => (
                                <div
                                    key={champ.championName}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '16px',
                                        padding: '16px',
                                        background: '#31313c20',
                                        borderRadius: '8px',
                                        border: '1px solid #31313c'
                                    }}
                                >
                                    <ChampionIcon
                                        championId={champ.championId}
                                        championName={champ.championName}
                                        size={56}
                                    />
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: '700', color: '#fff', marginBottom: '6px', fontSize: '15px' }}>
                                            {champ.championName}
                                        </div>
                                        <div style={{
                                            display: 'flex',
                                            gap: '16px',
                                            fontSize: '12px',
                                            color: '#9e9eb1',
                                            flexWrap: 'wrap'
                                        }}>
                                            <span>{champ.games} partidas</span>
                                            <span style={{ color: champ.winrate >= 50 ? chartColors.success : chartColors.danger }}>
                                                {champ.winrate}% WR
                                            </span>
                                            <span>{champ.avgKills} / {champ.avgDeaths} / {champ.avgAssists} KDA</span>
                                            <span>{typeof champ.kda === 'string' ? champ.kda : `${champ.kda} KDA`}</span>
                                        </div>
                                    </div>
                                    <div style={{
                                        textAlign: 'right',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '8px'
                                    }}>
                                        <div style={{
                                            padding: '6px 12px',
                                            borderRadius: '6px',
                                            background: champ.winrate >= 50 ? `${chartColors.success}20` : `${chartColors.danger}20`,
                                            border: `1px solid ${champ.winrate >= 50 ? chartColors.success : chartColors.danger}40`,
                                            color: champ.winrate >= 50 ? chartColors.success : chartColors.danger,
                                            fontSize: '12px',
                                            fontWeight: '700'
                                        }}>
                                            {champ.wins}W - {champ.losses}L
                                        </div>
                                        <div style={{ fontSize: '11px', color: '#9e9eb1' }}>
                                            {champ.avgDamage.toLocaleString()} daño
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}

            {!loading && championStats.length === 0 && (
                <div className="panel" style={{ padding: '60px 20px', textAlign: 'center' }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px', opacity: 0.3 }}>🏆</div>
                    <div style={{ color: '#9e9eb1', fontSize: '16px', marginBottom: '8px' }}>
                        No hay datos disponibles
                    </div>
                    <div style={{ color: '#9e9eb1', fontSize: '14px' }}>
                        Selecciona una cuenta y presiona actualizar
                    </div>
                </div>
            )}
        </div>
    );
};

export default ChampionAnalytics;
