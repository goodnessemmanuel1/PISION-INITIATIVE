// Optional hosting capabilities.
//
// When the site is opened as a Claude artifact it can use shared storage (db), file
// uploads (assets), downloads and viewer permissions. On any other host `window.claude`
// does not exist, every capability is null, and the site simply reads the static
// files in /content (board.json, resources.json).

let pending;

export function loadPlatform() {
  if (pending) return pending;
  pending = (async () => {
    const out = { inClaude: false, db: null, user: null, assets: null, downloads: null, canEdit: false };
    if (typeof window === 'undefined' || !window.claude || !window.claude.use) return out;
    out.inClaude = true;
    const names = ['db', 'user', 'assets', 'downloads'];
    const found = await Promise.all(names.map((n) => window.claude.use(n).catch(() => null)));
    names.forEach((n, i) => { out[n] = found[i]; });
    try { out.canEdit = out.user ? !!(await out.user.canEdit()) : false; } catch { /* not an editor */ }
    return out;
  })();
  return pending;
}
