import { AREAS, TOOLKITS, TK } from '../data/content.js';
import { useCollection } from '../lib/hooks.js';
import { extOf } from '../lib/format.js';
import { Icon, Arrow, Cta, SectionHead } from '../components/common.jsx';
import River from '../components/River.jsx';

const QUICK = [
  ['school', 'For schools', 'Enrichment and workshops', '#schools'],
  ['book', 'Free resources', 'Toolkits and guides', '#resources'],
  ['users', 'Volunteer', 'Mentor or facilitate', '#contact'],
  ['mail', 'Contact us', "We'd love to hear from you", '#contact'],
];

const INVOLVED = [
  ['users', 'Volunteer and mentor', 'Share your skills and experience as a facilitator, mentor or role model.'],
  ['school', 'Partner with us', 'Schools, libraries, charities and community groups, locally and internationally.'],
  ['hand', 'Support our work', 'Donations and other support help us build resources and reach more children.'],
];

function ResourcePreview({ r }) {
  return (
    <a className="card" href="#resources">
      <div className="res" style={{ gridTemplateColumns: 'auto minmax(0,1fr)' }}>
        <div className="doc">{extOf(r.fileName)}</div>
        <div>
          <span className="tag">{TK[r.cat] || 'Resource'}</span>
          <h3 style={{ margin: '6px 0 2px' }}>{r.title}</h3>
          {r.ages && <p className="note">Ages: {r.ages}</p>}
        </div>
      </div>
    </a>
  );
}

export default function Home({ platform }) {
  const { rows } = useCollection(platform, 'resources', 'created');
  const latest = rows.slice(-3).reverse();

  return (
    <>
      <section className="band hero">
        <div className="wrap">
          <div>
            <span className="eyebrow">Children and young people aged 5–20</span>
            <h1>Every child has potential. We help them discover it.</h1>
            <p className="lede">PISHON connects children and young people with the skills, knowledge, confidence and opportunities to thrive — through learning, digital skills, creativity, mentorship and wellbeing, alongside schools, libraries and families.</p>
            <div className="row" style={{ marginTop: 6 }}>
              <a className="btn" href="#programmes">What we do <Arrow /></a>
              <a className="btn ghost" href="#resources">Free resources</a>
            </div>
            <div className="trust"><span>Registered Scottish charity</span><span>Based in Aberdeen</span><span>Works with schools and libraries</span></div>
          </div>
          <div className="frame"><River /></div>
        </div>
      </section>

      <section className="quick">
        <div className="wrap">
          <div className="grid">
            {QUICK.map(([icon, t, d, href]) => (
              <a key={t} className="card" href={href}>
                <div className="ico"><Icon name={icon} /></div>
                <div><h3>{t}</h3><p>{d}</p></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap two">
          <div>
            <span className="eyebrow">Who we are</span>
            <h2>A charity helping every child find their brilliance</h2>
            <p className="lede" style={{ marginBottom: 16 }}>Our mission is to connect, empower and equip children and young people with the skills, knowledge, confidence and opportunities they need to discover their potential and thrive.</p>
            <p>We believe every child has unique abilities and something valuable to contribute. We work with schools, libraries, families and community organisations to make learning and development opportunities open to all.</p>
            <a className="btn ghost" href="#about">More about us <Arrow /></a>
          </div>
          <div className="stats">
            <div><b>5–20</b><span>years — the ages we support</span></div>
            <div><b>8</b><span>areas of work</span></div>
            <div><b>9</b><span>charitable objectives</span></div>
            <div><b>SC055839</b><span>Scottish charity number</span></div>
          </div>
        </div>
      </section>

      <section className="band sky">
        <div className="wrap">
          <SectionHead center eyebrow="What we do" title="Eight ways we support young people" lede="Our activities complement formal education and support children's wider development." />
          <div className="grid">
            {AREAS.map((a) => (
              <a key={a.k} href="#programmes" className="card">
                <div className="ico"><Icon name={a.icon} /></div>
                <h3>{a.t}</h3>
                <p>{a.d}</p>
                <span className="more">Learn more <Arrow /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap two">
          <div className="card" style={{ padding: 34, background: 'var(--sky)', borderColor: '#cfe0fa' }}>
            <span className="tag">Learning initiative</span>
            <h2 style={{ marginTop: 12 }}>PISHON Kids Connect</h2>
            <p style={{ fontSize: 17 }}>Structured, interactive sessions where children build digital, creative, research and practical skills — part of our wider commitment to children's learning, development and empowerment.</p>
            <a className="btn" href="#contact" style={{ marginTop: 8 }}>Ask about Kids Connect</a>
          </div>
          <div>
            <h3>Children can build skills in</h3>
            <ul className="tick" style={{ marginTop: 12 }}>
              <li>Digital skills and responsible technology use</li>
              <li>Creativity and design</li>
              <li>Research and independent learning</li>
              <li>Practical, hands-on projects</li>
            </ul>
            <p className="note" style={{ marginTop: 16 }}>Programmes also include workshops, holiday activities, school collaborations and library sessions.</p>
          </div>
        </div>
      </section>

      <section className="band sky">
        <div className="wrap">
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
            <div style={{ maxWidth: 640 }}><span className="eyebrow">Resources</span><h2 style={{ margin: 0 }}>Learn at home or in class</h2></div>
            <a className="btn ghost" href="#resources">View all resources <Arrow /></a>
          </div>
          {latest.length ? (
            <div className="grid">{latest.map((r) => <ResourcePreview key={r.id} r={r} />)}</div>
          ) : (
            <div className="grid">
              {TOOLKITS.slice(0, 3).map(([k, t, d]) => (
                <a className="card" key={k} href="#resources"><span className="tag">Coming soon</span><h3 style={{ margin: '8px 0 6px' }}>{t} toolkit</h3><p>{d}</p></a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead center eyebrow="Get involved" title="Help us reach more children" lede="There are many ways to be part of PISHON." />
          <div className="grid">
            {INVOLVED.map(([icon, t, d]) => (
              <a key={t} className="card" href="#contact">
                <div className="ico"><Icon name={icon} /></div>
                <h3>{t}</h3><p>{d}</p>
                <span className="more">Get in touch <Arrow /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Cta title="Let's talk about what we can do together" text="Parents, carers, schools, volunteers and partners are all welcome.">
        <a className="btn white" href="#contact">Contact us</a>
        <a className="btn outw" href="#board">Meet the board</a>
      </Cta>
    </>
  );
}
