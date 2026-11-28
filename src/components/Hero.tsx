import { ArrowUpRight } from 'lucide-react';
import profileImage from '@/assets/profile.jpg';

const marqueeItems: [string, string][] = [
  ['AI AGENTS', 'MULTI-AGENT ORCHESTRATION'],
  ['AGENTIC RAG', 'SYSTEMS'],
  ['LLM APPS', 'LANGGRAPH · LANGCHAIN'],
  ['EVALUATIONS', '& GUARDRAILS'],
  ['MCP', 'TOOLS & SANDBOXING'],
  ['AI SYSTEM', 'DESIGN'],
];

export default function Hero() {
  return (
    <>
      <section className="pf-hero" id="home" aria-labelledby="home-title">
        <div className="pf-hero-copy">
          <h1 id="home-title">
            <span>Parvez</span>
            <span className="pf-hero-accent">Ahamed</span>
          </h1>
          <p className="pf-hero-lead">
            I engineer intelligent systems, orchestrate AI agents, and turn complex ideas into
            scalable solutions. From machine learning to LLM-powered applications, I don't just
            explore the future, I build it.
          </p>
          <div className="pf-hero-actions">
            <a className="pf-btn pf-btn-primary" href="#contact">
              Let's Work Together <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="pf-btn pf-btn-secondary" href="#projects">
              View Projects <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <p className="pf-hero-tag">Learn the logic. Engineer the magic.</p>
        </div>

        <div className="pf-hero-art">
          <div className="pf-orbit" aria-hidden="true" />
          <img
            src={profileImage}
            alt="Parvez Ahamed"
            width={464}
            height={464}
            loading="eager"
            fetchPriority="high"
          />
          <span className="pf-chip pf-chip-agent">Agentic RAG</span>
          <span className="pf-chip pf-chip-graph">LangGraph</span>
          <span className="pf-chip pf-chip-mcp">MCP</span>
        </div>
      </section>

      <div className="pf-marquee" aria-hidden="true">
        <div className="pf-marquee-track">
          {[0, 1].map((copy) => (
            <div className="pf-marquee-group" key={copy}>
              {marqueeItems.map(([strong, rest]) => (
                <span key={strong}>
                  <b>{strong}</b> {rest}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
