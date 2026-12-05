export const fmtSize = (n) =>
  !n ? '' : n < 1048576 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1048576).toFixed(1)} MB`;

export const fmtDate = (ms) => {
  try { return new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); } catch { return ''; }
};

export const extOf = (name) => (String(name || '').split('.').pop() || 'file').slice(0, 4);

export const initials = (name) =>
  String(name || '?').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '?';

/** Where a resource file lives: a static path/URL, or an uploaded asset. */
export const fileHref = (r) => r.url || `/_blob/${r.assetId}`;
