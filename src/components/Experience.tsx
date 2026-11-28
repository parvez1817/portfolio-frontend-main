import Reveal from '@/components/Reveal';
import SpaceSection from '@/components/SpaceSection';

const experience = [
  {
    number: '01',
    period: 'Feb 2026 — Jul 2026',
    role: 'AI Engineer · RAG Development',
    organization: 'Sona College of Technology',
    details: [
      'Built an admissions chatbot over three years of institutional data, with document chunking and vector search.',
      'Developed ingestion, semantic and keyword retrieval, and LLM response generation; reached 91% RAGAS faithfulness.',
    ],
  },
  {
    number: '02',
    period: 'Jul 2025 — Sep 2025',
    role: 'Student ID Card Portal · MERN stack',
    organization: 'Sona College of Technology',
    details: [
      'Designed a digital student ID portal with secure authentication and centralized student records.',
      'Built the full-stack application with React and Node.js, using MongoDB for student data.',
    ],
  },
];

export default function Experience() {
  return (
    <SpaceSection id="experience" labelledBy="experience-title">
    <div className="pf-section pf-experience">
      <Reveal className="pf-heading">
        <div>
          <p className="pf-eyebrow">Experience</p>
          <h2 className="pf-title" id="experience-title">Where I’ve worked</h2>
        </div>
        <p className="pf-intro">A focused path through applied AI and full-stack engineering.</p>
      </Reveal>

      <div className="pf-exp-layout">
        <Reveal className="pf-exp-note">
          <span className="pf-eyebrow">Career timeline</span>
          <span className="pf-exp-count">
            {String(experience.length).padStart(2, '0')} <i>chapters</i>
          </span>
          <p>Building useful technology, one problem at a time.</p>
        </Reveal>

        <ol className="pf-exp-list">
          {experience.map((role, i) => (
            <li className="pf-exp-item" key={role.number}>
              <Reveal delay={i * 0.1}>
                <span className="pf-exp-node" aria-hidden="true" />
                <div className="pf-exp-copy">
                  <p className="pf-exp-period">{role.period}</p>
                  <h3>{role.role}</h3>
                  <h4>{role.organization}</h4>
                  <ul>
                    {role.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
    </SpaceSection>
  );
}
