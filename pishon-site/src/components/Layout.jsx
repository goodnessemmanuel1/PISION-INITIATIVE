import { useEffect, useState } from 'react';
import { NAV, EMAIL, SITE_URL, CHARITY_NO } from '../data/content.js';
import { Logo } from './common.jsx';

export function Header({ route }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  return (
    <>
      <div className="strip">
        <div className="wrap">
          <span>Registered Scottish charity {CHARITY_NO} · Aberdeen, Scotland</span>
          <span>{EMAIL}</span>
        </div>
      </div>
      <header className="top">
        <div className="wrap">
          <a className="brand" href="#home" aria-label="PISHON home">
            <Logo />
            <span><b>PISHON</b><small>Learning, Development and Community Initiative</small></span>
          </a>
          <button className="menu" aria-expanded={open} aria-controls="mainnav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
          <nav id="mainnav" className={`nav${open ? ' open' : ''}`} aria-label="Main">
            {NAV.map(([k, label]) => (
              <a key={k} className={`l${route === k ? ' on' : ''}`} href={`#${k}`} aria-current={route === k ? 'page' : undefined}>{label}</a>
            ))}
            <a className="btn sm" href="#contact" style={{ marginLeft: 8 }}>Get involved</a>
          </nav>
        </div>
      </header>
    </>
  );
}

const Links = ({ items }) => items.map(([k, label]) => <a className="lk" key={k} href={`#${k}`}>{label}</a>);

export function Footer() {
  return (
    <footer>
      <div className="cols">
        <div>
          <div className="row" style={{ marginBottom: 12, gap: 10 }}>
            <Logo size={36} />
            <b className="fbrand">PISHON</b>
          </div>
          <p>A child- and youth-development charity helping young people aged 5–20 discover their potential through learning, creativity, mentorship and community.</p>
          <p className="tagline">Impact · Learn · Empower</p>
        </div>
        <div>
          <h3>Explore</h3>
          <Links items={[['about', 'About us'], ['programmes', 'What we do'], ['schools', 'Schools'], ['resources', 'Resources']]} />
        </div>
        <div>
          <h3>Organisation</h3>
          <Links items={[['board', 'Board and team'], ['faq', 'FAQ'], ['contact', 'Contact us']]} />
        </div>
        <div>
          <h3>Contact</h3>
          <p style={{ margin: '0 0 8px' }}>{EMAIL}<br />Aberdeen, Scotland, United Kingdom</p>
          <a href={SITE_URL}>pishoninitiative.org.uk</a>
        </div>
      </div>
      <div className="base">
        <span>PISHON Global Initiative SCIO · Scottish Charitable Incorporated Organisation · Scottish Charity Number {CHARITY_NO}</span>
        <span>© {new Date().getFullYear()} PISHON Learning, Development and Community Initiative</span>
      </div>
    </footer>
  );
}
