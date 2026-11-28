import { Award, Medal, Trophy, type LucideIcon } from 'lucide-react';
import Reveal from '@/components/Reveal';

const palette = [
  ['var(--pf-teal)', 'var(--pf-indigo)'],
  ['var(--pf-cyan)', 'var(--pf-blue)'],
  ['var(--pf-blue)', 'var(--pf-violet)'],
  ['var(--pf-violet)', 'var(--pf-indigo)'],
];

const achievements: { event: string; college: string; prize: string; rank: string; icon: LucideIcon }[] = [
  { event: 'National-Level Tech Fest', college: 'Karpagam College', prize: '1st Prize', rank: '01', icon: Trophy },
  { event: 'Idea Pitching', college: 'Sona College of Technology', prize: '1st Prize', rank: '02', icon: Trophy },
  { event: 'Speakers Forum', college: 'Sona College of Technology', prize: '3rd Prize', rank: '03', icon: Medal },
  { event: 'START-A-THON’25', college: 'PSG College', prize: 'Participation', rank: '04', icon: Award },
];

export default function Achievements() {
  return (
    <section className="pf-section" id="achievements" aria-labelledby="achievements-title">
      <Reveal className="pf-heading">
        <div>
          <p className="pf-eyebrow">Recognition</p>
          <h2 className="pf-title" id="achievements-title">Achievements</h2>
        </div>
        <p className="pf-intro">Awards and standout moments from pitches, forums and tech fests.</p>
      </Reveal>

      <div className="pf-ach-grid">
        {achievements.map((a, i) => {
          const Icon = a.icon;
          return (
            <Reveal key={a.event} delay={i * 0.1}>
              <article
                className="pf-ach"
                style={{ height: '100%', ['--a1' as string]: palette[i][0], ['--a2' as string]: palette[i][1] }}
              >
                <span className="pf-ach-rank" aria-hidden="true">{a.rank}</span>
                <span className="pf-ach-icon" aria-hidden="true"><Icon /></span>
                <p className="pf-ach-prize">{a.prize}</p>
                <h3 className="pf-ach-event">{a.event}</h3>
                <p className="pf-ach-college">{a.college}</p>
                <span className="pf-ach-bar" aria-hidden="true" />
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
