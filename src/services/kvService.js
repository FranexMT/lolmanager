/**
 * Service to manage account persistence with optional sync.
 * Uses localStorage as primary source and Vercel KV for cloud sync.
 */

const STORAGE_KEY = 'lol-accounts';

// Get accounts from local storage primary
export const getAccounts = async (user = null) => {
    try {
        if (typeof window === 'undefined') return [];

        // 1. Check cloud if user is logged in
        if (user) {
            try {
                const response = await fetch('/api/sync', {
                    headers: {
                        'profile': user.profile,
                        'code': user.code
                    }
                });
                if (response.ok) {
                    const cloudAccounts = await response.json();
                    if (cloudAccounts && cloudAccounts.length > 0) {
                        // Sync back to local storage
                        localStorage.setItem(STORAGE_KEY, JSON.stringify(cloudAccounts));
                        return cloudAccounts;
                    }
                }
            } catch (err) {
                console.warn('Sync GET failed, falling back to local storage', err);
            }
        }

        // 2. Fallback to local storage
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        console.error('Error reading accounts:', error);
        return [];
    }
};

// Save accounts and sync if possible
export const syncAccounts = async (accounts, user = null) => {
    try {
        // 1. Always save locally first
        if (typeof window !== 'undefined') {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
        }

        // 2. Sync to cloud if user is logged in
        if (user) {
            await fetch('/api/sync', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'profile': user.profile,
                    'code': user.code
                },
                body: JSON.stringify({ accounts })
            });
        }
        return { success: true };
    } catch (error) {
        console.error('Sync POST failed:', error);
        // We still return true because it saved locally
        return { success: true, warning: 'Cloud sync failed' };
    }
};

// Legacy function signatures for compatibility
export const saveAccount = async (accountData, user = null) => {
    const accounts = await getAccounts();
    const existingIndex = accounts.findIndex(acc => acc.puuid === accountData.puuid);

    let updatedAccounts;
    if (existingIndex >= 0) {
        updatedAccounts = [...accounts];
        updatedAccounts[existingIndex] = { ...accountData, updatedAt: new Date().toISOString() };
    } else {
        updatedAccounts = [...accounts, { ...accountData, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }];
    }

    return await syncAccounts(updatedAccounts, user);
};

export const deleteAccount = async (puuid, user = null) => {
    const accounts = await getAccounts();
    const updatedAccounts = accounts.filter(acc => acc.puuid !== puuid);
    return await syncAccounts(updatedAccounts, user);
};
