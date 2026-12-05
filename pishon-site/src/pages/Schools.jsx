import { SCHOOL_OFFERS } from '../data/content.js';
import { PageHead, Cta } from '../components/common.jsx';

export default function Schools() {
  return (
    <>
      <PageHead route="schools" lede="Schools are key partners in children's learning, development, wellbeing and participation. We work alongside them, responding to identified needs and agreed objectives." />

      <section className="band">
        <div className="wrap two top-al">
          <div>
            <h2>How we can help</h2>
            <p>PISHON complements classroom learning and contributes to wider pupil development. Activities can run during the school day, as part of enrichment programmes, through project-based collaboration or in other agreed formats.</p>
            <div className="card" style={{ background: 'var(--sky)', borderColor: '#cfe0fa', marginTop: 18 }}>
              <h3>Not only after school</h3>
              <p style={{ color: 'var(--ink)' }}>We are a child- and youth-development charity, not just an after-school club. After-school and holiday sessions are delivery settings, not the limits of what we do.</p>
            </div>
          </div>
          <div>
            <h3>What we offer schools</h3>
            <ul className="tick" style={{ marginTop: 12 }}>{SCHOOL_OFFERS.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>

      <Cta title="Plan something together" text="Tell us about your pupils, priorities and timetable."><a className="btn white" href="#contact">Contact us</a></Cta>
    </>
  );
}
