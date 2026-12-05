import { ACRO, VALUES, OBJECTIVES } from '../data/content.js';
import { PageHead, Cta, SectionHead } from '../components/common.jsx';

export default function About() {
  return (
    <>
      <PageHead route="about" lede="A child- and youth-focused charity committed to enhancing the learning, development and empowerment of children and young people." />

      <section className="band">
        <div className="wrap two top-al">
          <div>
            <h2>Who we are</h2>
            <p>PISHON Learning, Development and Community Initiative is the public name of PISHON Global Initiative SCIO, a Scottish Charitable Incorporated Organisation (SC055839) based in Aberdeen.</p>
            <p>We believe every child has unique abilities, potential and something valuable to contribute. Our work helps children discover their strengths, develop practical skills, build confidence and become active participants in their communities.</p>
            <p>We work with children from different backgrounds, and collaborate with schools, libraries, families, charities and community organisations to make learning and development opportunities accessible.</p>
          </div>
          <div className="card" style={{ background: 'var(--sky)', borderColor: '#cfe0fa', padding: 30 }}>
            <h3>Mission</h3>
            <p style={{ color: 'var(--ink)', marginBottom: 18 }}>To connect, empower and equip children and young people with the skills, knowledge, confidence and opportunities they need to discover their potential and thrive.</p>
            <h3>Vision</h3>
            <p style={{ color: 'var(--ink)' }}>To connect every child to their brilliance and excellence through skills development, mentorship, digital learning and meaningful educational experiences, empowering them to thrive and make positive contributions to society.</p>
          </div>
        </div>
      </section>

      <section className="band sky">
        <div className="wrap">
          <SectionHead title="What PISHON stands for" />
          <div className="acro">
            {ACRO.map(([l, t, d]) => <div key={l}><b>{l}</b><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead title="Our values" />
          <div className="grid">
            {VALUES.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="band sky">
        <div className="wrap two top-al">
          <div><h2>Our objectives</h2><p className="lede">PISHON exists to:</p></div>
          <ol className="num">{OBJECTIVES.map((o) => <li key={o}>{o}</li>)}</ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap two top-al">
          <div>
            <h2>Our community approach</h2>
            <p>A child's development is supported by the wider community. Schools, community libraries and local organisations give children places to read, research, explore, create and build a positive relationship with learning.</p>
          </div>
          <div>
            <p style={{ marginTop: 6 }}>We encourage children to see these spaces as places where they can learn, contribute, ask questions and develop new interests — and we work with families and partners to create more ways for children to take part and thrive.</p>
          </div>
        </div>
      </section>

      <Cta title="Work with us" text="Tell us how you'd like to be involved."><a className="btn white" href="#contact">Contact us</a></Cta>
    </>
  );
}
