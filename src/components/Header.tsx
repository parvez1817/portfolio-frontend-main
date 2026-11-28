import { Moon, Sun, Menu, X } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Me', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href?.startsWith('#')) return;
    e.preventDefault();
    const id = href.slice(1);

    const scrollToEl = (el: HTMLElement) => {
      const headerEl = document.querySelector('header') as HTMLElement | null;
      const offset = (headerEl?.offsetHeight ?? 0) + 14;
      const y = el.getBoundingClientRect().top + window.scrollY - offset - 8;
      window.scrollTo({ top: id === 'home' ? 0 : y, behavior: 'smooth' });
      setMobileMenuOpen(false);
    };

    // Retry in case the section is lazy-loaded and not yet in the DOM
    let attempts = 0;
    const maxAttempts = 50;
    const tryFind = () => {
      const el = document.getElementById(id);
      if (el) return scrollToEl(el);
      attempts += 1;
      if (attempts <= maxAttempts) {
        setTimeout(tryFind, 100);
      } else {
        window.location.hash = href;
        setMobileMenuOpen(false);
      }
    };
    tryFind();
  }, []);

  return (
    <motion.header
      initial={{ y: -100, x: '-50%' }}
      animate={{ y: 0, x: '-50%' }}
      transition={{ duration: 0.6 }}
      className={`pf-header${scrolled ? ' is-scrolled' : ''}`}
      style={{ transform: undefined }}
    >
      <nav className="pf-header-bar" aria-label="Main navigation">
        <motion.a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="text-2xl font-bold gradient-text whitespace-nowrap"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Parvez Ahamed
        </motion.a>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-6 text-[0.83rem] xl:text-sm font-medium">
          {navLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="pf-nav-link whitespace-nowrap"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden rounded-full"
            aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden pf-mobile-menu"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-foreground/80 hover:text-foreground transition-smooth py-2"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
