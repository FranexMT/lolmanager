'use client';

import React, { Suspense } from 'react';
import { useApp } from '../../../context/AppContext';
import LoadingSpinner from '../../../components/LoadingSpinner';

const PerformanceInsights = React.lazy(() => import('../../../views/PerformanceInsights'));

export default function InsightsPage() {
    const { accounts, apiKey } = useApp();
    return (
        <Suspense fallback={
            <div className="panel panel-loading">
                <LoadingSpinner size="large" text="Cargando sección..." />
            </div>
        }>
            <PerformanceInsights accounts={accounts} apiKey={apiKey} />
        </Suspense>
    );
}
