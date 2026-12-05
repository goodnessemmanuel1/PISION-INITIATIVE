import { TITLES } from '../data/content.js';

const PATHS = {
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z|M4 19V5',
  code: 'M8 8l-4 4 4 4|M16 8l4 4-4 4|M13 5l-2 14',
  paint: 'M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.5-1.6 0-1-.8-1.4-.8-2.4 0-1 .8-1.6 1.8-1.6H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3z|M7.5 11h.01|M10 7.5h.01|M15 7.5h.01',
  star: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z|M3 12h18|M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z',
  leaf: 'M5 19c0-8 5-14 15-14 0 10-6 15-14 15|M5 19l7-7',
  brief: 'M4 8h16v11H4z|M9 8V5h6v3|M4 13h16',
  down: 'M12 4v11|M7 10l5 5 5-5|M5 20h14',
  up: 'M12 20V9|M7 14l5-5 5 5|M5 4h14',
  ext: 'M14 4h6v6|M20 4l-9 9|M18 14v6H4V6h6',
  trash: 'M4 7h16|M9 7V4h6v3|M6 7l1 13h10l1-13',
  mail: 'M3 6h18v12H3z|M3 7l9 6 9-6',
  edit: 'M4 20h4L19 9l-4-4L4 16z',
  arrow: 'M5 12h14|M13 6l6 6-6 6',
  school: 'M3 10l9-5 9 5-9 5z|M7 12v5c3 2 7 2 10 0v-5',
  users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z|M3 20c0-3 3-5 6-5s6 2 6 5|M16 5a3 3 0 0 1 0 6|M18 15c2 .6 3 2.2 3 5',
  hand: 'M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z',
};

export function Icon({ name, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name].split('|').map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

export const Arrow = () => <Icon name="arrow" size={18} />;

export function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#1456c4" />
      <path d="M9 28 Q20 20 31 28 M9 21 Q20 13 31 21" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="20" cy="10" r="3" fill="#bfe0ff" />
    </svg>
  );
}

export function PageHead({ route, lede }) {
  return (
    <section className="phead">
      <div className="wrap">
        <div className="crumbs"><a href="#home">Home</a> / {TITLES[route]}</div>
        <h1>{TITLES[route]}</h1>
        {lede && <p className="lede" style={{ marginTop: 16 }}>{lede}</p>}
      </div>
    </section>
  );
}

export function Cta({ title, text, children }) {
  return (
    <section className="band">
      <div className="wrap">
        <div className="cta">
          <div><h2>{title}</h2><p>{text}</p></div>
          <div className="row">{children}</div>
        </div>
      </div>
    </section>
  );
}

export const SectionHead = ({ eyebrow, title, lede, center }) => (
  <div className={`head${center ? ' c' : ''}`}>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2>{title}</h2>
    {lede && <p className="lede">{lede}</p>}
  </div>
);
