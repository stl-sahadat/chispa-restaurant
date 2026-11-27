'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { FullSiteData, DEFAULT_SITE_DATA, mergeSiteData } from '@/data/site';

const LOCAL_STORAGE_KEY = 'chispa-cms-v2';
const BROADCAST_CHANNEL = 'chispa-cms-sync';

interface SiteDataContextValue {
  data: FullSiteData;
  isSyncing: boolean;
  storageTarget: 'cloud' | 'local';
  saveData: (next: FullSiteData) => Promise<{ ok: boolean; target: 'cloud' | 'local'; error?: string }>;
  resetData: () => Promise<{ ok: boolean; target: 'cloud' | 'local' }>;
}

const SiteDataContext = createContext<SiteDataContextValue>({
  data: DEFAULT_SITE_DATA,
  isSyncing: false,
  storageTarget: 'local',
  saveData: async () => ({ ok: true, target: 'local' }),
  resetData: async () => ({ ok: true, target: 'local' }),
});

export function useSiteData() {
  return useContext(SiteDataContext);
}

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<FullSiteData>(DEFAULT_SITE_DATA);
  const [isSyncing, setIsSyncing] = useState(false);
  const [storageTarget, setStorageTarget] = useState<'cloud' | 'local'>('local');

  useEffect(() => {
    // 1. Drop legacy cache key and load instant local cache first
    try {
      localStorage.removeItem('chispa-cms-v1');
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setData(mergeSiteData(parsed));
      }
    } catch {}

    // 2. Fetch live cloud state from Cloudflare Pages Function (/api/cms) if available
    let mounted = true;
    fetch('/api/cms', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return null;
        const json = await res.json();
        return json;
      })
      .then((json) => {
        if (!mounted || !json) return;
        if (json.source === 'kv') {
          setStorageTarget('cloud');
        }
        if (json.data) {
          const merged = mergeSiteData(json.data);
          setData(merged);
          try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(merged));
          } catch {}
        } else if (json.source === 'kv') {
          setData(DEFAULT_SITE_DATA);
          try {
            localStorage.removeItem(LOCAL_STORAGE_KEY);
          } catch {}
        }
      })
      .catch(() => {
        // Running on plain static host without KV function -> localStorage mode
      });

    // 3. Cross-tab instant synchronization via BroadcastChannel & storage event
    let channel: BroadcastChannel | null = null;
    try {
      channel = new BroadcastChannel(BROADCAST_CHANNEL);
      channel.onmessage = (event) => {
        if (event.data?.type === 'update' && event.data.payload) {
          setData(mergeSiteData(event.data.payload));
        } else if (event.data?.type === 'reset') {
          setData(DEFAULT_SITE_DATA);
        }
      };
    } catch {}

    const handleStorage = (e: StorageEvent) => {
      if (e.key === LOCAL_STORAGE_KEY) {
        if (e.newValue) {
          try {
            setData(mergeSiteData(JSON.parse(e.newValue)));
          } catch {}
        } else {
          setData(DEFAULT_SITE_DATA);
        }
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      mounted = false;
      channel?.close();
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const saveData = useCallback(async (next: FullSiteData) => {
    const merged = mergeSiteData(next);
    setIsSyncing(true);
    setData(merged);

    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(merged));
      const ch = new BroadcastChannel(BROADCAST_CHANNEL);
      ch.postMessage({ type: 'update', payload: merged });
      ch.close();
    } catch {}

    try {
      const res = await fetch('/api/cms', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(merged),
      });
      if (res.ok) {
        const json = await res.json();
        if (json.source === 'kv') {
          setStorageTarget('cloud');
          setIsSyncing(false);
          return { ok: true, target: 'cloud' as const };
        }
      }
    } catch {}

    setIsSyncing(false);
    return { ok: true, target: 'local' as const };
  }, []);

  const resetData = useCallback(async () => {
    setIsSyncing(true);
    setData(DEFAULT_SITE_DATA);

    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      const ch = new BroadcastChannel(BROADCAST_CHANNEL);
      ch.postMessage({ type: 'reset' });
      ch.close();
    } catch {}

    try {
      const res = await fetch('/api/cms', { method: 'DELETE' });
      if (res.ok) {
        setStorageTarget('cloud');
        setIsSyncing(false);
        return { ok: true, target: 'cloud' as const };
      }
    } catch {}

    setIsSyncing(false);
    return { ok: true, target: 'local' as const };
  }, []);

  return (
    <SiteDataContext.Provider value={{ data, isSyncing, storageTarget, saveData, resetData }}>
      {children}
    </SiteDataContext.Provider>
  );
}
