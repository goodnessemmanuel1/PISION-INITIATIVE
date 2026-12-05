import { FAQ } from '../data/content.js';
import { PageHead } from '../components/common.jsx';

export default function Faq() {
  return (
    <>
      <PageHead route="faq" lede="Answers to common questions about PISHON." />
      <section className="band">
        <div className="wrap" style={{ maxWidth: 880 }}>
          {FAQ.map(([q, a], i) => (
            <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
          ))}
          <p style={{ marginTop: 20 }}>Still have a question? <a href="#contact">Get in touch</a>.</p>
        </div>
      </section>
    </>
  );
}
