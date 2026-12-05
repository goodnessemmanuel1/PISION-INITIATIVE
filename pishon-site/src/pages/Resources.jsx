import { useMemo, useRef, useState } from 'react';
import { TOOLKITS, TK } from '../data/content.js';
import { useCollection } from '../lib/hooks.js';
import { extOf, fileHref, fmtDate, fmtSize } from '../lib/format.js';
import { PageHead, Icon, SectionHead } from '../components/common.jsx';

function Uploader({ platform }) {
  const [f, setF] = useState({ title: '', desc: '', cat: 'guides', ages: '' });
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const input = useRef(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!file) { setMsg('Choose a file to upload.'); return; }
    if (!f.title.trim()) { setMsg('Give the resource a title.'); return; }
    setBusy(true); setMsg('Uploading…');
    try {
      const a = await platform.assets.upload(file);
      await platform.db.collection('resources').add({
        title: f.title.trim(), desc: f.desc.trim(), cat: f.cat, ages: f.ages.trim(),
        assetId: a.id, fileName: file.name, size: a.sizeBytes || file.size, type: a.contentType || file.type, created: Date.now(),
      });
      setF({ title: '', desc: '', cat: f.cat, ages: '' }); setFile(null);
      if (input.current) input.current.value = '';
      setMsg('Uploaded. It now appears in the list for everyone who can open this site.');
    } catch (x) {
      setMsg(x && x.code === 'quota_exceeded' ? 'Storage is full — remove an old resource first.' : 'Upload failed. Files must be PDF, image or text, up to 20 MB.');
    }
    setBusy(false);
  };

  return (
    <form className="admin" onSubmit={submit}>
      <h3><Icon name="up" size={20} /> Upload a resource</h3>
      <p className="note">Only editors see this panel. Accepted: PDF, images and text files up to 20 MB — save Word documents as PDF first.</p>
      <div className="two" style={{ gap: '0 18px', marginTop: 12 }}>
        <div className="field"><label htmlFor="r-title">Title</label><input id="r-title" value={f.title} onChange={set('title')} /></div>
        <div className="field"><label htmlFor="r-cat">Toolkit</label><select id="r-cat" value={f.cat} onChange={set('cat')}>{TOOLKITS.map((t) => <option key={t[0]} value={t[0]}>{t[1]}</option>)}</select></div>
        <div className="field"><label htmlFor="r-ages">Age range</label><input id="r-ages" value={f.ages} onChange={set('ages')} placeholder="e.g. 6–16, or Parents and educators" /></div>
        <div className="field"><label htmlFor="r-file">File</label><input id="r-file" ref={input} type="file" accept=".pdf,.png,.jpg,.jpeg,.webp,.gif,.txt,.md,.csv" onChange={(e) => setFile(e.target.files[0] || null)} /></div>
      </div>
      <div className="field"><label htmlFor="r-desc">Short description</label><textarea id="r-desc" style={{ minHeight: 90 }} value={f.desc} onChange={set('desc')} /></div>
      {msg && <div className="flash" role="status">{msg}</div>}
      <button className="btn" disabled={busy}>{busy ? 'Uploading…' : 'Upload resource'}</button>
    </form>
  );
}

export default function Resources({ platform }) {
  const { rows, loading, status } = useCollection(platform, 'resources', 'created');
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [note, setNote] = useState('');

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.slice().reverse().filter((x) => (cat === 'all' || x.cat === cat) && (!s || [x.title, x.desc, x.ages, TK[x.cat]].join(' ').toLowerCase().includes(s)));
  }, [rows, cat, q]);
  const counts = useMemo(() => { const m = {}; rows.forEach((r) => { m[r.cat] = (m[r.cat] || 0) + 1; }); return m; }, [rows]);

  const canEdit = !!(platform && platform.canEdit && platform.db && platform.assets);
  const needsSignIn = !!(platform && platform.inClaude && !platform.db && !rows.length);

  const download = async (r) => {
    setNote('');
    try {
      const res = await fetch(fileHref(r));
      if (!res.ok) throw new Error('fetch');
      await platform.downloads.save({ filename: r.fileName || `${r.title}.pdf`, data: await res.blob() });
    } catch (e) {
      if (e && e.code === 'declined') return;
      setNote('Download is not available here — use Open to view the file, then save it from there.');
    }
  };
  const remove = async (r) => {
    try {
      await platform.db.collection('resources').doc(r.id).delete();
      if (platform.assets && r.assetId) await platform.assets.delete(r.assetId).catch(() => {});
    } catch { setNote("Couldn't remove that resource."); }
  };

  return (
    <>
      <PageHead route="resources" lede="Free activities, workbooks and guides for children, parents, educators, schools, libraries and community groups." />
      <section className="band">
        <div className="wrap">
          {canEdit && <div style={{ marginBottom: 28 }}><Uploader platform={platform} /></div>}

          <div style={{ maxWidth: 460, marginBottom: 14 }}>
            <label htmlFor="r-q">Search resources</label>
            <input id="r-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title, topic or age" />
          </div>
          <div className="row" role="group" aria-label="Filter by toolkit" style={{ gap: 8, marginBottom: 22 }}>
            <button className={`chip${cat === 'all' ? ' on' : ''}`} onClick={() => setCat('all')}>All{rows.length ? ` (${rows.length})` : ''}</button>
            {TOOLKITS.map((t) => (
              <button key={t[0]} className={`chip${cat === t[0] ? ' on' : ''}`} onClick={() => setCat(t[0])}>{t[1]}{counts[t[0]] ? ` (${counts[t[0]]})` : ''}</button>
            ))}
          </div>

          {note && <div className="flash" role="status">{note}</div>}
          {loading && <p className="note">Loading resources…</p>}
          {status === 'slow' && <p className="note">Resources can't be reached yet — please check back shortly.</p>}
          {!loading && needsSignIn && (
            <div className="empty"><h3>Sign in to view resources</h3><p style={{ margin: '0 auto' }}>Resources are stored securely. Sign in to Claude to see and download them, or <a href="#contact">contact us</a> to request a copy.</p></div>
          )}
          {!loading && !needsSignIn && !list.length && (
            <div className="empty">
              <h3>{rows.length ? 'No resources match' : 'New resources coming soon'}</h3>
              <p style={{ margin: '0 auto' }}>{rows.length ? 'Try another toolkit or search term.' : "We're preparing our first toolkits. Check back soon, or contact us to be told when they're ready."}</p>
            </div>
          )}

          <div className="list">
            {list.map((r) => (
              <article key={r.id} className="card res">
                <div className="doc">{extOf(r.fileName || r.url)}</div>
                <div>
                  <h3>{r.title}</h3>
                  {r.desc && <p style={{ marginBottom: 6 }}>{r.desc}</p>}
                  <div className="meta">{[TK[r.cat] || 'Resource', r.ages && `Ages: ${r.ages}`, fmtSize(r.size), r.created && `Added ${fmtDate(r.created)}`].filter(Boolean).join(' · ')}</div>
                </div>
                <div className="row acts">
                  {platform && platform.downloads
                    ? <button className="btn sm" onClick={() => download(r)}><Icon name="down" size={16} /> Download</button>
                    : <a className="btn sm" href={fileHref(r)} download><Icon name="down" size={16} /> Download</a>}
                  <a className="btn sm ghost" href={fileHref(r)} target="_blank" rel="noopener noreferrer"><Icon name="ext" size={16} /> Open</a>
                  {canEdit && r.assetId && <button className="btn sm ghost" onClick={() => remove(r)} aria-label={`Remove ${r.title}`}><Icon name="trash" size={16} /></button>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band sky">
        <div className="wrap">
          <SectionHead title="Toolkits in development" lede="Our library grows as programmes and partnerships evolve. Each resource lists its age range, learning objectives, skills, duration, materials and reflection questions." />
          <div className="grid">
            {TOOLKITS.slice(0, 8).map((t) => <div className="card" key={t[0]}><h3>{t[1]} toolkit</h3><p>{t[2]}</p></div>)}
          </div>
        </div>
      </section>
    </>
  );
}
