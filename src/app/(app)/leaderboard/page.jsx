'use client';

import React, { Suspense } from 'react';
import { useApp } from '../../../context/AppContext';
import LoadingSpinner from '../../../components/LoadingSpinner';

const Leaderboard = React.lazy(() => import('../../../views/Leaderboard'));

export default function LeaderboardPage() {
    const { accounts, apiKey } = useApp();
    return (
        <Suspense fallback={
            <div className="panel panel-loading">
                <LoadingSpinner size="large" text="Cargando sección..." />
            </div>
        }>
            <Leaderboard accounts={accounts} apiKey={apiKey} />
        </Suspense>
    );
}
