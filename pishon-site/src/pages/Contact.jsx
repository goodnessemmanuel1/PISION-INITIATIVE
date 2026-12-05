import { useState } from 'react';
import { EMAIL, SITE_URL, CHARITY_NO } from '../data/content.js';
import { PageHead, Icon } from '../components/common.jsx';

const WHO = ['Parent or carer', 'School or teacher', 'Volunteer or mentor', 'Partner organisation', 'Supporter or donor', 'Young person', 'Other'];

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', who: WHO[0], msg: '' });
  const [ready, setReady] = useState(null);
  const [copied, setCopied] = useState('');
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.msg.trim()) { setErr('Please add your name and a message.'); return; }
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) { setErr("That email address doesn't look right."); return; }
    setErr('');
    const subject = `Website enquiry from ${f.name.trim()} (${f.who})`;
    const body = `Name: ${f.name.trim()}\nEmail: ${f.email.trim() || 'not given'}\nI am: ${f.who}\n\n${f.msg.trim()}`;
    setReady({ subject, body, href: `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` });
    setCopied('');
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${EMAIL}\nSubject: ${ready.subject}\n\n${ready.body}`);
      setCopied(`Copied — paste it into a new email to ${EMAIL}`);
    } catch { setCopied("Couldn't copy automatically — please select the text above."); }
  };

  return (
    <>
      <PageHead route="contact" lede="We'd love to hear from parents, carers, schools, volunteers, facilitators, community organisations, partners and supporters." />
      <section className="band">
        <div className="wrap two top-al">
          <form onSubmit={submit} noValidate>
            <div className="field"><label htmlFor="c-name">Your name</label><input id="c-name" autoComplete="name" value={f.name} onChange={set('name')} /></div>
            <div className="field"><label htmlFor="c-email">Your email</label><input id="c-email" type="email" autoComplete="email" value={f.email} onChange={set('email')} /></div>
            <div className="field"><label htmlFor="c-who">I am a…</label><select id="c-who" value={f.who} onChange={set('who')}>{WHO.map((o) => <option key={o}>{o}</option>)}</select></div>
            <div className="field"><label htmlFor="c-msg">Message</label><textarea id="c-msg" value={f.msg} onChange={set('msg')} /></div>
            {err && <div className="flash" role="alert">{err}</div>}
            <button className="btn"><Icon name="mail" size={18} /> Prepare my email</button>
            {ready && (
              <div className="admin" style={{ marginTop: 18 }} role="status">
                <h3>Your message is ready to send</h3>
                <p className="note">This form doesn't send messages itself. Open it in your email app, or copy it and email {EMAIL}.</p>
                <pre className="msg">{`Subject: ${ready.subject}\n\n${ready.body}`}</pre>
                <div className="row"><a className="btn sm" href={ready.href}>Open in email app</a><button type="button" className="btn sm ghost" onClick={copy}>Copy message</button></div>
                {copied && <p className="note" style={{ marginTop: 10 }}>{copied}</p>}
              </div>
            )}
          </form>
          <div>
            <div className="card" style={{ background: 'var(--sky)', borderColor: '#cfe0fa' }}>
              <h3>Contact details</h3>
              <p style={{ color: 'var(--ink)' }}><strong>Email:</strong> {EMAIL}<br /><strong>Website:</strong> <a href={SITE_URL}>pishoninitiative.org.uk</a><br /><strong>Location:</strong> Aberdeen, Scotland, United Kingdom</p>
              <p style={{ color: 'var(--ink)', marginTop: 12 }}><strong>Registered name:</strong> PISHON Global Initiative SCIO<br /><strong>Legal structure:</strong> Scottish Charitable Incorporated Organisation<br /><strong>Scottish Charity Number:</strong> {CHARITY_NO}</p>
            </div>
            <h3 style={{ marginTop: 26 }}>Ways to get involved</h3>
            <ul className="tick">
              <li>Programmes and school collaborations</li><li>Volunteering and facilitating activities</li><li>Mentoring young people</li>
              <li>Partnerships, locally and internationally</li><li>Donations and other support</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
