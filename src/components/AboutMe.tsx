import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

const principles = [
  {
    number: '01',
    title: 'Outcomes over outputs',
    description:
      'Measure the result that matters. The admission RAG system reached 91% faithfulness, not just a larger feature list.',
    accent: 'hsl(173 80% 45%)',
  },
  {
    number: '02',
    title: 'Built for real use',
    description:
      'Turn research into practical systems, from institutional Q&A to tools that help people make everyday decisions.',
    accent: 'hsl(190 90% 52%)',
  },
  {
    number: '03',
    title: 'People at the center',
    description:
      'Make complex AI workflows useful and understandable for the people who depend on the answer.',
    accent: 'hsl(210 90% 62%)',
  },
  {
    number: '04',
    title: 'Trust through evaluation',
    description:
      'Treat retrieval quality, guardrails and sandboxing as part of the product—not an afterthought.',
    accent: 'hsl(235 80% 68%)',
  },
  {
    number: '05',
    title: 'Ship, measure, iterate',
    description:
      'Start with a working baseline, instrument it, and improve it with real feedback instead of guesses.',
    accent: 'hsl(262 80% 70%)',
  },
  {
    number: '06',
    title: 'Always learning',
    description:
      'Stay curious about new models, frameworks and patterns, and turn what I learn into practical projects.',
    accent: 'hsl(160 70% 48%)',
  },
];

export default function AboutMe() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: -1 | 1) =>
    trackRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });

  return (
    <section className="pf-section" id="about" aria-labelledby="about-title">
      <Reveal className="pf-heading">
        <div>
          <p className="pf-eyebrow">About me</p>
          <h2 className="pf-title" id="about-title">Building AI that actually works.</h2>
        </div>
        <p className="pf-intro">
          My work spans machine learning, multi-agent workflows and production RAG pipelines. I
          care about evaluation, guardrails and sandboxing as much as the model itself, because an
          agent is only useful when you can trust it.
        </p>
      </Reveal>

      <Reveal className="pf-principles-bar">
        <div>
          <p className="pf-eyebrow">How I build</p>
          <h3>Six ideas behind the work</h3>
        </div>
        <div className="pf-arrows" aria-label="Principles carousel controls">
          <button type="button" className="pf-arrow" aria-label="Scroll principles left" onClick={() => scrollBy(-1)}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" className="pf-arrow" aria-label="Scroll principles right" onClick={() => scrollBy(1)}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </Reveal>

      <Reveal>
        <div className="pf-principles-track" ref={trackRef}>
          {principles.map((p) => (
            <article className="pf-principle" key={p.number} style={{ ['--card-accent' as string]: p.accent }}>
              <span className="pf-principle-num">{p.number} / {String(principles.length).padStart(2, '0')}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <span className="pf-principle-mark" aria-hidden="true">✳</span>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="pf-edu-head">
        <p className="pf-eyebrow">Education</p>
        <h3>Academic background</h3>
      </Reveal>
      <div className="pf-edu-grid">
        <Reveal>
          <article className="pf-edu-item">
            <span className="pf-edu-tag">01 · ENGINEERING</span>
            <h3>Bachelor of Engineering <span>(AIML)</span></h3>
            <p>Sona College of Technology · Anna University</p>
            <strong>CGPA 8.14 <small>/ 10</small></strong>
            <span className="pf-edu-note">No arrears</span>
          </article>
        </Reveal>
        <Reveal delay={0.1}>
          <article className="pf-edu-item">
            <span className="pf-edu-tag">02 · HIGHER SECONDARY</span>
            <h3>Higher Secondary Education</h3>
            <p>St. John’s Matric Hr. Sec. School</p>
            <strong>85.5<small>%</small></strong>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
