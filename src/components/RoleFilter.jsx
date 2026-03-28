import React from 'react';
import { chartColors, getRoleColor } from './charts/chartTheme';

const RoleFilter = ({ matches = [], selectedRole, onRoleChange, puuid }) => {
    // Count matches per role
    const roleCounts = {
        ALL: matches.length,
        TOP: 0,
        JUNGLE: 0,
        MIDDLE: 0,
        BOTTOM: 0,
        UTILITY: 0
    };

    matches.forEach(match => {
        const participant = match.info?.participants?.find(p => p.puuid === puuid);
        if (participant) {
            const role = participant.teamPosition || participant.individualPosition || 'UNKNOWN';
            if (roleCounts[role] !== undefined) {
                roleCounts[role]++;
            }
        }
    });

    const roles = [
        { key: 'ALL', label: 'Todos', icon: '⚔️' },
        { key: 'TOP', label: 'Top', icon: '🛡️' },
        { key: 'JUNGLE', label: 'Jungle', icon: '🌳' },
        { key: 'MIDDLE', label: 'Mid', icon: '✨' },
        { key: 'BOTTOM', label: 'ADC', icon: '🏹' },
        { key: 'UTILITY', label: 'Support', icon: '💚' }
    ];

    return (
        <div style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            padding: '16px 0'
        }}>
            {roles.map(role => {
                const count = roleCounts[role.key];
                const isActive = selectedRole === role.key;
                const roleColor = role.key === 'ALL' ? chartColors.primary : getRoleColor(role.key);

                return (
                    <button
                        key={role.key}
                        onClick={() => onRoleChange(role.key)}
                        disabled={count === 0 && role.key !== 'ALL'}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '10px 16px',
                            borderRadius: '8px',
                            background: isActive ? `${roleColor}20` : 'transparent',
                            border: `2px solid ${isActive ? roleColor : '#30363d'}`,
                            color: isActive ? roleColor : count === 0 ? '#30363d' : '#8b949e',
                            fontSize: '13px',
                            fontWeight: '600',
                            cursor: count === 0 && role.key !== 'ALL' ? 'not-allowed' : 'pointer',
                            transition: 'all 0.2s',
                            opacity: count === 0 && role.key !== 'ALL' ? 0.3 : 1
                        }}
                        onMouseEnter={(e) => {
                            if (count > 0 || role.key === 'ALL') {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                if (!isActive) {
                                    e.currentTarget.style.borderColor = roleColor;
                                    e.currentTarget.style.color = roleColor;
                                }
                            }
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            if (!isActive) {
                                e.currentTarget.style.borderColor = '#30363d';
                                e.currentTarget.style.color = count === 0 ? '#30363d' : '#8b949e';
                            }
                        }}
                    >
                        <span style={{ fontSize: '16px' }}>{role.icon}</span>
                        <span>{role.label}</span>
                        <span style={{
                            padding: '2px 6px',
                            borderRadius: '4px',
                            background: isActive ? `${roleColor}40` : '#30363d',
                            fontSize: '11px',
                            fontWeight: '700'
                        }}>
                            {count}
                        </span>
                    </button>
                );
            })}
        </div>
    );
};

export default RoleFilter;
