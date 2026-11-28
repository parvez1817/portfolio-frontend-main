import { ArrowUpRight, Github, Instagram, Linkedin, MapPin } from 'lucide-react';
import { navLinks } from '@/components/Header';

const socials = [
  { label: 'GitHub', href: 'https://github.com/parvez1817/', icon: Github },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/parvez-ahamed-953717309?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
    icon: Linkedin,
  },
  { label: 'Instagram', href: 'https://www.instagram.com/stringer_.xo._', icon: Instagram },
];

export default function Footer() {
  return (
    <footer className="pf-footer">
      <div className="pf-footer-main">
        <div className="pf-footer-brand-block">
          <a className="pf-footer-brand" href="#home">Parvez Ahamed</a>
          <p>Learn the logic. Engineer the magic.</p>
          <span className="pf-footer-location">
            <MapPin aria-hidden="true" /> Salem, Tamil Nadu, India
          </span>
          <div className="pf-socials">
            {socials.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="pf-footer-nav">
          <p className="pf-eyebrow">Explore</p>
          <nav aria-label="Footer navigation">
            {navLinks.slice(1).map((l) => (
              <a key={l.name} href={l.href}>{l.name}</a>
            ))}
          </nav>
        </div>

        <div className="pf-footer-contact">
          <p className="pf-eyebrow">Available for</p>
          <p>AI engineering roles, agent projects and collaborations.</p>
          <a className="pf-footer-email" href="mailto:parvezahamed700@gmail.com">
            Get in touch <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="pf-footer-bottom">
        <span>© 2026 Parvez Ahamed. All rights reserved.</span>
        <a href="#home">Back to top <ArrowUpRight aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
