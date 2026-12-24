import { useCallback, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'blazin-bonnets-garage';
const EVENT = 'garage-updated';
let fallback = '[]';

function getSnapshot(): string {
  try { return localStorage.getItem(STORAGE_KEY) ?? fallback; }
  catch { return fallback; }
}

function readIds(raw: string): string[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? [...new Set(parsed.filter((id): id is string => typeof id === 'string'))] : [];
  } catch { return []; }
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

export function useGarage() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => '[]');
  const savedIds = readIds(snapshot);
  const toggle = useCallback((id: string) => {
    const previous = readIds(getSnapshot());
    fallback = JSON.stringify(previous.includes(id) ? previous.filter(value => value !== id) : [...previous, id]);
    try { localStorage.setItem(STORAGE_KEY, fallback); } catch { /* in-memory fallback */ }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return { savedIds, toggle, isSaved: (id: string) => savedIds.includes(id), count: savedIds.length };
}

export function useGarageCount() { return useGarage().count; }
