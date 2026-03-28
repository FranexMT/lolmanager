'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getAccounts, saveAccount, deleteAccount } from '../services/kvService';

const STORAGE_ACCOUNTS = 'lol-accounts';
const STORAGE_API_KEY = 'riot-api-key';
const STORAGE_PROFILE = 'aether-profile';

const AppContext = createContext(null);

export function AppProvider({ children }) {
    const [user, setUserState] = useState(null);
    const [apiKey, setApiKeyState] = useState('');
    const [accounts, setAccountsState] = useState([]);
    const [accountsLoaded, setAccountsLoaded] = useState(false);

    // Hydrate from localStorage on mount (client only)
    useEffect(() => {
        if (typeof window === 'undefined') return;
        setApiKeyState(localStorage.getItem(STORAGE_API_KEY) || '');
        const savedProfile = localStorage.getItem(STORAGE_PROFILE);
        if (savedProfile) {
            try {
                setUserState(JSON.parse(savedProfile));
            } catch (_) {
                setUserState(null);
            }
        }
    }, []);

    // Load accounts when user is known (after hydration or login)
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const load = async () => {
            const list = await getAccounts(user);
            setAccountsState(list);
            setAccountsLoaded(true);
        };
        load();
    }, [user]);

    // Persist user to localStorage
    useEffect(() => {
        if (typeof window === 'undefined') return;
        if (user) {
            localStorage.setItem(STORAGE_PROFILE, JSON.stringify(user));
        } else {
            localStorage.removeItem(STORAGE_PROFILE);
        }
    }, [user]);

    // Persist apiKey to localStorage
    useEffect(() => {
        if (typeof window === 'undefined') return;
        localStorage.setItem(STORAGE_API_KEY, apiKey);
    }, [apiKey]);

    // Persist accounts to localStorage whenever they change (and optionally sync to KV)
    useEffect(() => {
        if (typeof window === 'undefined' || !accountsLoaded) return;
        localStorage.setItem(STORAGE_ACCOUNTS, JSON.stringify(accounts));
    }, [accounts, accountsLoaded]);

    const setUser = useCallback((value) => {
        setUserState(value);
    }, []);

    const logout = useCallback(() => {
        setUserState(null);
        setAccountsState([]);
    }, []);

    const setApiKey = useCallback((value) => {
        setApiKeyState(value);
    }, []);

    const setAccounts = useCallback((updater) => {
        setAccountsState(prev => (typeof updater === 'function' ? updater(prev) : updater));
    }, []);

    const addAccount = useCallback(async (account) => {
        setAccountsState(prev => {
            if (prev.some(a => a.puuid === account.puuid)) return prev;
            return [...prev, account];
        });
        if (user) {
            try {
                await saveAccount(account, user);
            } catch (err) {
                console.warn('Cloud save after add failed', err);
            }
        }
    }, [user]);

    const updateAccount = useCallback(async (puuid, updatedData) => {
        let merged = null;
        setAccountsState(prev => {
            const next = prev.map(a => (a.puuid === puuid ? ((merged = { ...a, ...updatedData }), merged) : a));
            return next;
        });
        if (user && merged) {
            try {
                await saveAccount(merged, user);
            } catch (err) {
                console.warn('Cloud save after update failed', err);
            }
        }
    }, [user]);

    const removeAccount = useCallback(async (puuid) => {
        if (user) {
            try {
                await deleteAccount(puuid, user);
            } catch (err) {
                console.warn('Cloud delete failed', err);
            }
        }
        setAccountsState(prev => prev.filter(a => a.puuid !== puuid));
    }, [user]);

    const value = {
        user,
        setUser,
        logout,
        apiKey,
        setApiKey,
        accounts,
        setAccounts,
        addAccount,
        updateAccount,
        removeAccount,
        accountsLoaded
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useApp must be used within AppProvider');
    return ctx;
}
