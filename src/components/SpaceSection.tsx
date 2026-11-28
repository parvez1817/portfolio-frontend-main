import type { ReactNode } from 'react';

interface SpaceSectionProps {
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Starfield background used by the "Expertise" design and reused on
 * alternating sections. It forces dark theme tokens inside, so content
 * stays readable even when the site is in light mode.
 */
export default function SpaceSection({ id, labelledBy, className = '', children }: SpaceSectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`pf-space ${className}`.trim()}>
      <div className="pf-particles" aria-hidden="true">
        {Array.from({ length: 32 }, (_, i) => (
          <span key={i} />
        ))}
      </div>
      <div className="pf-space-inner">{children}</div>
    </section>
  );
}
