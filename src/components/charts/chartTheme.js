// Chart theme configuration for recharts
// Consistent styling across all charts in the application

export const chartColors = {
    primary: '#5383e8',
    success: '#0ac8b9',
    warning: '#e19255',
    danger: '#e84057',
    gold: '#c8aa6e',
    purple: '#a855f7',
    cyan: '#22d3ee',

    // Role colors
    top: '#ff6b6b',
    jungle: '#4ecdc4',
    middle: '#45b7d1',
    bottom: '#feca57',
    utility: '#a29bfe',

    // Damage types
    physical: '#ee5a6f',
    magic: '#4dabf7',
    true: '#f1f3f5',

    // Text colors
    text: '#ffffff',
    textSecondary: '#9e9eb1',

    // Background
    background: '#282830',
    backgroundDark: '#1c1c1f',
    border: '#31313c'
};

export const chartTheme = {
    // Tooltip styling
    tooltip: {
        contentStyle: {
            backgroundColor: '#1c1c1f',
            border: '1px solid #31313c',
            borderRadius: '8px',
            padding: '12px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)'
        },
        labelStyle: {
            color: '#ffffff',
            fontWeight: '600',
            marginBottom: '4px'
        },
        itemStyle: {
            color: '#9e9eb1'
        }
    },

    // Grid styling
    grid: {
        stroke: '#31313c',
        strokeDasharray: '3 3',
        strokeOpacity: 0.3
    },

    // Axis styling
    axis: {
        stroke: '#31313c',
        tick: {
            fill: '#9e9eb1',
            fontSize: 11
        },
        label: {
            fill: '#ffffff',
            fontSize: 12,
            fontWeight: '600'
        }
    },

    // Legend styling
    legend: {
        iconSize: 12,
        wrapperStyle: {
            paddingTop: '20px',
            fontSize: '12px',
            color: '#9e9eb1'
        }
    }
};

// Helper function to get color by index
export const getColorByIndex = (index) => {
    const colors = [
        chartColors.primary,
        chartColors.success,
        chartColors.warning,
        chartColors.gold,
        chartColors.purple,
        chartColors.cyan,
        chartColors.danger
    ];
    return colors[index % colors.length];
};

// Helper function to get role color
export const getRoleColor = (role) => {
    const roleMap = {
        'TOP': chartColors.top,
        'JUNGLE': chartColors.jungle,
        'MIDDLE': chartColors.middle,
        'BOTTOM': chartColors.bottom,
        'UTILITY': chartColors.utility
    };
    return roleMap[role] || chartColors.primary;
};

// Helper to format numbers for display
export const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
};

// Custom tooltip formatter
export const customTooltipFormatter = (value, name, props) => {
    if (typeof value === 'number') {
        return [formatNumber(value), name];
    }
    return [value, name];
};
