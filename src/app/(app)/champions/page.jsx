'use client';

import React, { Suspense } from 'react';
import { useApp } from '../../../context/AppContext';
import LoadingSpinner from '../../../components/LoadingSpinner';

const ChampionAnalytics = React.lazy(() => import('../../../views/ChampionAnalytics'));

export default function ChampionsPage() {
    const { accounts, apiKey } = useApp();
    return (
        <Suspense fallback={
            <div className="panel panel-loading">
                <LoadingSpinner size="large" text="Cargando sección..." />
            </div>
        }>
            <ChampionAnalytics accounts={accounts} apiKey={apiKey} />
        </Suspense>
    );
}
