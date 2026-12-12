import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';

const NAV_ITEMS = [
  { href: '#hello', label: 'HELLO' },
  { href: '#skills', label: 'SKILLS' },
  { href: '#projects', label: 'PROJECTS' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Garis progres scroll merah di tepi atas
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />

      <header
        className={`site-nav${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}
      >
        <div className="nav-row container">
          <a href="#top" className="nav-brand">
            <span className="brand-bar" aria-hidden="true" />
            <span>RICHOU.DEV</span>
          </a>

          <nav className="nav-links" aria-label="Navigasi utama">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
            <a href="#contact" className="nav-cta">
              CONTACT
            </a>
          </nav>

          <button
            className={`nav-toggle ${menuOpen ? 'active' : ''}`}
            type="button"
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className="mobile-drawer container"
              aria-label="Navigasi mobile"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {NAV_ITEMS.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
              <a href="#contact" className="mobile-cta" onClick={() => setMenuOpen(false)}>
                CONTACT ↗
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
