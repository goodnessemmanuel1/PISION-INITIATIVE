import { AREAS, HOW } from '../data/content.js';
import { PageHead, Icon } from '../components/common.jsx';

export default function Programmes() {
  return (
    <>
      <PageHead route="programmes" lede="Inclusive, practical and participatory learning across eight areas, adapted to different ages, abilities and interests." />

      <section className="band">
        <div className="wrap">
          <div className="grid">
            {AREAS.map((a) => (
              <div className="card" key={a.k}>
                <div className="ico"><Icon name={a.icon} /></div>
                <h3>{a.t}</h3>
                <p style={{ marginBottom: 14 }}>{a.d}</p>
                <ul className="tick">{a.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band sky">
        <div className="wrap two top-al">
          <div>
            <h2>How we work</h2>
            <p>We make activities engaging, accessible and relevant to children's everyday lives. Depending on the programme and partnership, they take place in schools, libraries, community venues, online or other suitable settings.</p>
          </div>
          <ul className="tick">{HOW.map((h) => <li key={h}>{h}</li>)}</ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap two">
          <div className="card" style={{ borderColor: 'var(--blue)', borderWidth: 2, padding: 32 }}>
            <span className="tag">Programme</span>
            <h2 style={{ marginTop: 10 }}>PISHON Kids Connect</h2>
            <p>Structured opportunities for children to develop digital, creative, research and practical skills through interactive learning, within PISHON's wider commitment to children's learning, development and empowerment.</p>
          </div>
          <div>
            <h3>Also on offer</h3>
            <p>Workshops, holiday activities, school collaborations, library programmes and other community initiatives across all our areas of work.</p>
            <a className="btn" href="#contact">Ask about a programme</a>
          </div>
        </div>
      </section>
    </>
  );
}
