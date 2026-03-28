'use client';

import React, { Suspense } from 'react';
import { useApp } from '../../../context/AppContext';
import LoadingSpinner from '../../../components/LoadingSpinner';

const ChampionMastery = React.lazy(() => import('../../../views/ChampionMastery'));

export default function MasteryPage() {
    const { accounts, apiKey } = useApp();
    return (
        <Suspense fallback={
            <div className="panel panel-loading">
                <LoadingSpinner size="large" text="Cargando sección..." />
            </div>
        }>
            <ChampionMastery accounts={accounts} apiKey={apiKey} />
        </Suspense>
    );
}
