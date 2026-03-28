import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { chartTheme, chartColors, formatNumber } from './chartTheme';

const ChampionStatsChart = ({ data, dataKey = 'winrate', height = 300, maxItems = 10 }) => {
    if (!data || data.length === 0) {
        return (
            <div style={{
                height: `${height}px`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#9e9eb1',
                fontSize: '14px'
            }}>
                No hay datos de campeones disponibles
            </div>
        );
    }

    // Get label for the data key
    const getLabel = (key) => {
        const labels = {
            winrate: 'Winrate %',
            games: 'Partidas',
            kda: 'KDA',
            avgDamage: 'Daño Promedio',
            avgCS: 'CS Promedio',
            avgGold: 'Oro Promedio'
        };
        return labels[key] || key;
    };

    // Sort and limit data
    const sortedData = [...data]
        .sort((a, b) => {
            if (dataKey === 'kda') {
                const aKDA = a.kda === 'Perfect' ? 999 : parseFloat(a.kda);
                const bKDA = b.kda === 'Perfect' ? 999 : parseFloat(b.kda);
                return bKDA - aKDA;
            }
            return (b[dataKey] || 0) - (a[dataKey] || 0);
        })
        .slice(0, maxItems);

    // Prepare chart data
    const chartData = sortedData.map(champ => ({
        name: champ.championName,
        value: dataKey === 'kda'
            ? (champ.kda === 'Perfect' ? 999 : parseFloat(champ.kda))
            : champ[dataKey],
        games: champ.games,
        displayValue: champ[dataKey]
    }));

    const CustomTooltip = ({ active, payload }) => {
        if (!active || !payload || !payload.length) return null;

        const data = payload[0].payload;
        const champion = sortedData.find(c => c.championName === data.name);

        return (
            <div style={{
                ...chartTheme.tooltip.contentStyle,
                minWidth: '200px'
            }}>
                <div style={{
                    color: '#fff',
                    fontWeight: '600',
                    marginBottom: '8px',
                    fontSize: '13px'
                }}>
                    {data.name}
                </div>
                <div style={{ fontSize: '12px', color: '#9e9eb1', marginBottom: '8px' }}>
                    {champion.games} partidas
                </div>
                <div style={{
                    color: chartColors.primary,
                    fontSize: '14px',
                    fontWeight: '600',
                    marginBottom: '4px'
                }}>
                    {getLabel(dataKey)}: {data.displayValue}
                </div>
                {dataKey === 'winrate' && (
                    <div style={{ fontSize: '11px', color: '#9e9eb1' }}>
                        {champion.wins}W / {champion.losses}L
                    </div>
                )}
            </div>
        );
    };

    // Get color based on value
    const getColor = (value, index) => {
        if (dataKey === 'winrate') {
            if (value >= 60) return chartColors.success;
            if (value >= 50) return chartColors.primary;
            return chartColors.danger;
        }
        return chartColors.primary;
    };

    return (
        <ResponsiveContainer width="100%" height={height}>
            <BarChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid {...chartTheme.grid} />
                <XAxis
                    dataKey="name"
                    {...chartTheme.axis}
                    tick={{ fill: chartTheme.axis.tick.fill, fontSize: 10 }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                />
                <YAxis
                    {...chartTheme.axis}
                    tick={{ fill: chartTheme.axis.tick.fill }}
                    tickFormatter={(value) => {
                        if (dataKey === 'kda' && value === 999) return 'Perfect';
                        return formatNumber(value);
                    }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend {...chartTheme.legend} formatter={() => getLabel(dataKey)} />
                <Bar
                    dataKey="value"
                    radius={[8, 8, 0, 0]}
                >
                    {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={getColor(entry.value, index)} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
};

export default ChampionStatsChart;
