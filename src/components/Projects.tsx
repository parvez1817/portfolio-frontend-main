import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

const projects = [
  {
    number: '01',
    title: 'Blood Group Detection',
    description:
      'An ML model that predicts blood groups from fingerprint analysis, built for accuracy and real-time processing.',
    tags: ['Python', 'TensorFlow / Keras', 'MobileNetV2'],
    demo: 'https://fingroop-ai.netlify.app/',
  },
  {
    number: '02',
    title: 'AI Security Operations Office',
    description:
      'An interactive 3D virtual SOC with six specialist agents for task delegation, vulnerability investigation, code remediation and verification.',
    tags: ['Python', 'LangGraph', 'React', '3D visualization'],
    repo: 'https://github.com/parvez1817/AI-Security-Team',
  },
  {
    number: '03',
    title: 'NutriX',
    description:
      'An agentic nutrition optimizer that reads menus, estimates protein and recommends meals around budget, dietary preferences and allergies.',
    tags: ['FastAPI', 'LangGraph', 'Gemini', 'MongoDB', 'OCR'],
    repo: 'https://github.com/parvez1817/examNutri',
  },
  {
    number: '04',
    title: 'Cultural Chronicles',
    description:
      'A VR experience for exploring cultural stories and tourist places through immersive 360-degree environments.',
    tags: ['VR', 'React', 'Interactive design'],
    demo: 'https://latest-vr.onrender.com',
  },
  {
    number: '05',
    title: 'MechaLocate',
    description:
      'A web-based mechanical component locator that brings component search into one accessible, centralized database.',
    tags: ['Django', 'MySQL', 'Python', 'HTML / CSS'],
    repo: 'https://github.com/parvez1817/MehcaLocate',
  },
];

export default function Projects() {
  const [active, setActive] = useState(0);

  return (
    <section className="pf-section pf-projects" id="projects" aria-labelledby="projects-title">
      <Reveal className="pf-heading">
        <div>
          <p className="pf-eyebrow">Selected work</p>
          <h2 className="pf-title" id="projects-title">Projects</h2>
        </div>
        <p className="pf-intro">A selection of systems, experiments and interactive builds.</p>
      </Reveal>

      <div className="pf-project-track" aria-label="Project case studies">
        {projects.map((project, index) => {
          const isActive = active === index;
          return (
            <article className={`pf-project${isActive ? ' is-active' : ''}`} key={project.number}>
              <button
                type="button"
                className="pf-project-trigger"
                aria-expanded={isActive}
                onClick={() => setActive(index)}
              >
                <span className="pf-project-bar" aria-hidden="true" />
                <span className="pf-project-index">{project.number} / 05</span>
                <span className="pf-project-title">{project.title}</span>
                <span className="pf-project-details">
                  <span>{project.description}</span>
                  <span className="pf-tags">
                    {project.tags.map((tag) => (
                      <i key={tag}>{tag}</i>
                    ))}
                  </span>
                  {project.demo ? (
                    <a
                      className="pf-project-open"
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View live demo <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : project.repo ? (
                    <a
                      className="pf-project-open"
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View repo <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="pf-project-open">
                      Selected project <ArrowUpRight aria-hidden="true" />
                    </span>
                  )}
                </span>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
