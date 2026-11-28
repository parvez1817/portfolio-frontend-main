import Reveal from '@/components/Reveal';
import SpaceSection from '@/components/SpaceSection';

const expertise = [
  {
    number: '01',
    title: 'Engineering',
    color: 'hsl(173 80% 45%)',
    items: [
      'AI agents',
      'Multi-agent orchestration',
      'Agentic RAG',
      'Sandboxing',
      'Agent loops',
      'Evaluation & guardrails',
      'AI system design',
      'Tools & MCP',
    ],
  },
  {
    number: '02',
    title: 'Technologies',
    color: 'hsl(210 90% 62%)',
    items: ['LangGraph', 'LangChain', 'CrewAI', 'LangSmith', 'Ollama', 'FastAPI', 'Docker', 'Git & GitHub'],
  },
  {
    number: '03',
    title: 'Data layers',
    color: 'hsl(262 80% 70%)',
    items: ['MongoDB', 'MySQL', 'Redis', 'Vector databases', 'JWT'],
  },
];

export default function Skills() {
  return (
    <SpaceSection id="skills" labelledBy="skills-title">
      <div className="pf-expertise-stage">
        <Reveal className="pf-heading">
          <div>
            <p className="pf-eyebrow">Expertise</p>
            <h2 className="pf-title" id="skills-title">What I work with</h2>
          </div>
          <p className="pf-intro">
            Skills, tools and data layers that make up my AI engineering stack.
          </p>
        </Reveal>

        <div className="pf-expertise-grid">
          {expertise.map((group, i) => (
            <Reveal key={group.number} delay={i * 0.1}>
              <article className="pf-group" style={{ ['--group-color' as string]: group.color }}>
                <span className="pf-group-number">{group.number}</span>
                <h3>{group.title}</h3>
                <div className="pf-skill-list">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </SpaceSection>
  );
}
