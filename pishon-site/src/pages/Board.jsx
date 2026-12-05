import { useState } from 'react';
import { useCollection } from '../lib/hooks.js';
import { initials } from '../lib/format.js';
import { PageHead, Icon } from '../components/common.jsx';

function BoardForm({ platform, initial, onDone }) {
  const [f, setF] = useState({ name: initial?.name || '', role: initial?.role || '', bio: initial?.bio || '' });
  const [photo, setPhoto] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    if (!f.role.trim()) { setErr('Add a role.'); return; }
    setBusy(true); setErr('');
    try {
      let photoId = initial?.photoId || '';
      if (photo) {
        if (!platform.assets) throw new Error('Uploads are not available here.');
        photoId = (await platform.assets.upload(photo)).id;
      }
      const body = { name: f.name.trim(), role: f.role.trim(), bio: f.bio.trim(), photoId, placeholder: !f.name.trim(), order: initial?.order || Date.now() };
      const col = platform.db.collection('board');
      if (initial?.id) await col.doc(initial.id).set(body); else await col.add(body);
      onDone();
    } catch (x) {
      setErr(x && x.code === 'quota_exceeded' ? 'Storage is full.' : "Couldn't save — please try again.");
    }
    setBusy(false);
  };

  return (
    <form className="admin" onSubmit={save} style={{ marginTop: 16 }}>
      <h3>{initial ? 'Edit board member' : 'Add board member'}</h3>
      <div className="two" style={{ gap: '0 18px' }}>
        <div className="field"><label htmlFor="bm-name">Name</label><input id="bm-name" value={f.name} onChange={set('name')} placeholder="Leave blank to keep as a placeholder" /></div>
        <div className="field"><label htmlFor="bm-role">Role</label><input id="bm-role" value={f.role} onChange={set('role')} placeholder="e.g. Chair, Trustee" /></div>
      </div>
      <div className="field"><label htmlFor="bm-bio">Short bio</label><textarea id="bm-bio" value={f.bio} onChange={set('bio')} /></div>
      <div className="field"><label htmlFor="bm-photo">Photo (optional)</label><input id="bm-photo" type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => setPhoto(e.target.files[0] || null)} /></div>
      {err && <div className="flash" role="alert">{err}</div>}
      <div className="row"><button className="btn" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button><button type="button" className="btn ghost" onClick={onDone}>Cancel</button></div>
    </form>
  );
}

export default function Board({ platform }) {
  const { rows, live, loading, status } = useCollection(platform, 'board', 'order');
  const [editing, setEditing] = useState(null);
  const canEdit = !!(platform && platform.canEdit && platform.db);
  const remove = async (m) => { try { await platform.db.collection('board').doc(m.id).delete(); } catch { /* ignore */ } };

  return (
    <>
      <PageHead route="board" lede="The trustees and team who guide PISHON's work and keep children's safety, wellbeing and voices at the centre." />
      <section className="band">
        <div className="wrap">
          {status === 'slow' && <p className="note">Board details are taking a while to load.</p>}
          {!loading && rows.some((m) => m.placeholder) && <p className="note">Placeholder cards will be replaced with trustee names and biographies soon.</p>}
          <div className="grid">
            {rows.map((m) => (
              <article key={m.id} className={`card person${m.placeholder ? ' ph' : ''}`}>
                <div className="avatar">{m.photoId ? <img src={`/_blob/${m.photoId}`} alt={m.name || m.role} /> : m.placeholder ? '?' : initials(m.name)}</div>
                <div><h3 style={{ marginBottom: 2 }}>{m.name || 'Name to be added'}</h3><div className="role">{m.role}</div></div>
                <p>{m.bio || 'Biography coming soon.'}</p>
                {canEdit && live && (
                  <div className="row">
                    <button className="btn sm ghost" onClick={() => setEditing(m)}><Icon name="edit" size={16} /> Edit</button>
                    <button className="btn sm ghost" onClick={() => remove(m)} aria-label={`Remove ${m.name || m.role}`}><Icon name="trash" size={16} /></button>
                  </div>
                )}
              </article>
            ))}
          </div>
          {canEdit && (
            <div style={{ marginTop: 22 }}>
              {editing
                ? <BoardForm platform={platform} initial={editing === 'new' ? null : editing} onDone={() => setEditing(null)} />
                : <><button className="btn" onClick={() => setEditing('new')}>Add board member</button> <span className="note">Only editors see this.</span></>}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
