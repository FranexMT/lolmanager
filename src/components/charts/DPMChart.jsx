import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { chartTheme, chartColors, formatNumber } from './chartTheme';
import { format } from 'date-fns';

const DPMChart = React.memo(({ data, showLegend = true, height = 350 }) => {
    // Prepare data for chart (memoized)
    const chartData = React.useMemo(() => {
        if (!data) return [];
        return data.map((item, index) => ({
            name: item.champion,
            dpm: parseInt(item.dpm),
            match: `M${index + 1}`,
            date: format(new Date(item.timestamp), 'dd/MM'),
            win: item.win
        })).reverse();
    }, [data]);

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
                No hay datos de DPM disponibles
            </div>
        );
    }

    const CustomTooltip = ({ active, payload }) => {
        if (!active || !payload || !payload.length) return null;

        const data = payload[0].payload;
        return (
            <div style={{
                background: 'rgba(13, 13, 17, 0.95)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '12px',
                borderRadius: '12px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
                minWidth: '180px'
            }}>
                <div style={{
                    color: '#fff',
                    fontWeight: '800',
                    marginBottom: '8px',
                    fontSize: '14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    {data.champion}
                    <span style={{
                        fontSize: '10px',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        background: data.win ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                        color: data.win ? '#10b981' : '#ef4444'
                    }}>
                        {data.win ? 'WIN' : 'LOSS'}
                    </span>
                </div>
                <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '8px' }}>
                    {data.date} • {data.match}
                </div>
                <div style={{
                    color: '#fff',
                    fontSize: '18px',
                    fontWeight: '900',
                    fontFamily: '"Roboto Mono", monospace'
                }}>
                    {formatNumber(data.dpm)} <span style={{ fontSize: '10px', color: '#64748b' }}>DPM</span>
                </div>
            </div>
        );
    };

    const CustomDot = (props) => {
        const { cx, cy, payload } = props;
        if (!cx || !cy) return null;

        return (
            <g>
                <circle
                    cx={cx}
                    cy={cy}
                    r={6}
                    fill={payload.win ? '#10b981' : '#ef4444'}
                    stroke="rgba(13, 13, 17, 0.8)"
                    strokeWidth={2}
                />
                {payload.win && (
                    <circle cx={cx} cy={cy} r={10} fill="#10b981" fillOpacity={0.15} />
                )}
            </g>
        );
    };

    return (
        <ResponsiveContainer width="100%" height={height}>
            <AreaChart data={chartData} margin={{ top: 20, right: 30, bottom: 0, left: 0 }}>
                <defs>
                    <linearGradient id="colorDpm" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={chartColors.primary} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={chartColors.primary} stopOpacity={0} />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis
                    dataKey="match"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }}
                    dy={10}
                />
                <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }}
                    tickFormatter={formatNumber}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }} />
                <Area
                    type="monotone"
                    dataKey="dpm"
                    stroke={chartColors.primary}
                    strokeWidth={4}
                    fillOpacity={1}
                    fill="url(#colorDpm)"
                    dot={<CustomDot />}
                    activeDot={{ r: 8, strokeWidth: 0, fill: '#fff' }}
                    animationDuration={500}
                />
            </AreaChart>
        </ResponsiveContainer>
    );
});

export default DPMChart;
