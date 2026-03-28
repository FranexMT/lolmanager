'use client';

import React, { Suspense } from 'react';
import { useApp } from '../../../context/AppContext';
import LoadingSpinner from '../../../components/LoadingSpinner';

const DPMStats = React.lazy(() => import('../../../views/DPMStats'));

export default function DPMPage() {
    const { accounts, apiKey } = useApp();
    return (
        <Suspense fallback={
            <div className="panel panel-loading">
                <LoadingSpinner size="large" text="Cargando sección..." />
            </div>
        }>
            <DPMStats accounts={accounts} apiKey={apiKey} />
        </Suspense>
    );
}
