'use client';

import React, { Suspense } from 'react';
import { useApp } from '../../../context/AppContext';
import LoadingSpinner from '../../../components/LoadingSpinner';

const LiveGame = React.lazy(() => import('../../../views/LiveGame'));

export default function LivePage() {
    const { accounts, apiKey } = useApp();
    return (
        <Suspense fallback={
            <div className="panel panel-loading">
                <LoadingSpinner size="large" text="Cargando sección..." />
            </div>
        }>
            <LiveGame accounts={accounts} apiKey={apiKey} />
        </Suspense>
    );
}
