import { useEffect, useState } from 'react';
import { loadPlatform } from './platform.js';

const ROUTES = ['home', 'about', 'programmes', 'schools', 'board', 'resources', 'faq', 'contact'];
const readRoute = () => {
  const h = (window.location.hash || '').replace(/^#/, '');
  return ROUTES.includes(h) ? h : 'home';
};

/** Tiny hash router: #about, #resources, ... (plain #name, as artifact hosts require). */
export function useHashRoute() {
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const on = () => { setRoute(readRoute()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

/** Resolves the optional hosting capabilities once; null while loading. */
export function usePlatform() {
  const [platform, setPlatform] = useState(null);
  useEffect(() => {
    let alive = true;
    loadPlatform().then((p) => { if (alive) setPlatform({ ...p }); });
    return () => { alive = false; };
  }, []);
  return platform;
}

const sortBy = (rows, field) =>
  rows.slice().sort((a, b) => (a[field] > b[field] ? 1 : a[field] < b[field] ? -1 : 0));

/**
 * Reads a collection. Live shared storage wins when it has documents; otherwise the
 * static file /content/<name>.json is used. Returns { rows, live, loading, status }.
 */
export function useCollection(platform, name, orderField) {
  const [fixed, setFixed] = useState(null);
  const [live, setLive] = useState({ rows: null, status: 'idle' });
  const db = platform && platform.db;

  useEffect(() => {
    let alive = true;
    fetch(`./content/${name}.json`, { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => [])
      .then((j) => { if (alive) setFixed(Array.isArray(j) ? sortBy(j, orderField) : []); });
    return () => { alive = false; };
  }, [name, orderField]);

  useEffect(() => {
    if (!db) { setLive({ rows: null, status: platform ? 'none' : 'loading' }); return undefined; }
    setLive((s) => ({ ...s, status: 'loading' }));
    const timer = setTimeout(() => setLive((s) => ({ ...s, status: s.rows ? 'stale' : 'slow' })), 10000);
    const unsub = db.collection(name).orderBy(orderField, 'asc').onSnapshot(
      (snap) => {
        if (!snap.metadata.fromCache) clearTimeout(timer);
        setLive({ rows: snap.docs.map((d) => ({ id: d.id, ...d.data() })), status: snap.metadata.fromCache ? 'cache' : 'ok' });
      },
      () => { clearTimeout(timer); setLive((s) => ({ rows: s.rows, status: 'error' })); },
    );
    return () => { clearTimeout(timer); unsub(); };
  }, [platform, db, name, orderField]);

  const hasLive = !!(live.rows && live.rows.length);
  const loading = platform === null || (fixed === null && !hasLive) || (!!db && live.status === 'loading' && !live.rows);
  return { rows: hasLive ? live.rows : fixed || [], live: hasLive, loading, status: live.status };
}
