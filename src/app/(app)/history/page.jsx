'use client';

import React, { Suspense } from 'react';
import { useApp } from '../../../context/AppContext';
import LoadingSpinner from '../../../components/LoadingSpinner';

const MatchHistoryPage = React.lazy(() => import('../../../views/MatchHistoryPage'));

export default function HistoryPage() {
    const { accounts, apiKey } = useApp();
    return (
        <Suspense fallback={
            <div className="panel panel-loading">
                <LoadingSpinner size="large" text="Cargando sección..." />
            </div>
        }>
            <MatchHistoryPage accounts={accounts} apiKey={apiKey} />
        </Suspense>
    );
}
