import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { IconArrowUpRight, IconMenu2, IconX } from '@tabler/icons-react';
import Magnetic from '@/components/core/Magnetic';
import { useAssistant } from '@/components/assistant/assistantContext';
import { useLang, useT } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';
import { PERSON } from '@/data/profile';

const LINK_DEFS = [
  { to: '/', key: 'home' },
  { to: '/projects', key: 'work' },
  { to: '/about', key: 'about' },
  { to: '/contact', key: 'contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { lang, toggle: toggleLang } = useLang();
  const { openAssistant } = useAssistant();
  const t = useT();
  const links = LINK_DEFS.map(link => ({ ...link, label: t(copy.nav[link.key]) }));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav__inner container">
          <Link to="/" className="nav__brand" aria-label={t(copy.nav.home)}>
            <span className="nav__mark">{PERSON.initials}</span>
            <span className="nav__name">{PERSON.shortName}</span>
          </Link>

          <nav className="nav__links">
            {links.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
              >
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="nav__cta">
            <button
              type="button"
              className="nav__lang"
              onClick={toggleLang}
              aria-label={t(copy.nav.lang)}
            >
              {lang === 'pt' ? 'EN' : 'PT'}
            </button>
            <Magnetic strength={0.4}>
              <button type="button" className="btn btn--primary" onClick={() => openAssistant()}>
                <span>{t(copy.nav.quote)}</span>
                <IconArrowUpRight size={17} />
              </button>
            </Magnetic>
          </div>

          <button
            className="nav__burger"
            onClick={() => setOpen(o => !o)}
            aria-label={t(copy.nav.menu)}
          >
            {open ? <IconX size={24} /> : <IconMenu2 size={24} />}
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`}>
        <nav>
          {links.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className="mobile-menu__link"
              style={{ transitionDelay: `${0.08 + i * 0.06}s` }}
            >
              <span className="mobile-menu__idx">0{i + 1}</span>
              {link.label}
            </NavLink>
          ))}
          <button
            type="button"
            className="mobile-menu__link mobile-menu__link--btn"
            style={{ transitionDelay: `${0.08 + links.length * 0.06}s` }}
            onClick={() => {
              setOpen(false);
              openAssistant();
            }}
          >
            <span className="mobile-menu__idx">↗</span>
            {t(copy.nav.quote)}
          </button>
          <button
            className="mobile-menu__link mobile-menu__link--btn"
            style={{ transitionDelay: `${0.08 + (links.length + 1) * 0.06}s` }}
            onClick={toggleLang}
          >
            <span className="mobile-menu__idx">{lang === 'pt' ? 'EN' : 'PT'}</span>
            {lang === 'pt' ? 'English' : 'Português'}
          </button>
        </nav>
      </div>

      <style>{`
        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 9000;
          transition: background 0.7s var(--ease-power3-out), backdrop-filter 0.7s var(--ease-power3-out), border-color 0.7s var(--ease-power3-out);
          border-bottom: 1px solid transparent;
        }
        .nav.is-scrolled {
          background: rgba(8, 9, 14, 0.6);
          backdrop-filter: blur(16px) saturate(150%);
          -webkit-backdrop-filter: blur(16px) saturate(150%);
          border-bottom: 1px solid var(--line);
        }
        .nav__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 76px;
        }
        .nav__brand {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          font-family: var(--font-display);
          font-weight: 700;
        }
        .nav__mark {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          border-radius: 12px;
          background: var(--grad-ice);
          color: #07080d;
          font-size: 0.95rem;
          letter-spacing: -0.03em;
        }
        .nav__name {
          font-size: 1.02rem;
          letter-spacing: -0.01em;
        }
        .nav__links {
          display: flex;
          gap: 0.2rem;
          padding: 0.3rem;
          border-radius: 99px;
          border: 1px solid var(--line);
          background: rgba(255, 255, 255, 0.02);
        }
        .nav__link {
          position: relative;
          padding: 0.5rem 0.9rem;
          border-radius: 99px;
          font-size: 0.86rem;
          font-weight: 500;
          white-space: nowrap;
          color: var(--ink-dim);
          transition: color 0.7s var(--ease-power3-out), background 0.7s var(--ease-power3-out);
        }
        .nav__link:hover {
          color: var(--ink);
        }
        .nav__link.is-active {
          color: #07080d;
          background: var(--ink);
        }
        .nav__burger {
          display: none;
          color: var(--ink);
        }
        .nav__cta {
          display: flex;
          align-items: center;
          gap: 0.7rem;
        }
        .nav__lang {
          min-width: 42px;
          height: 42px;
          border-radius: 99px;
          border: 1px solid var(--line-strong);
          color: var(--ink);
          font-family: var(--font-mono);
          font-size: 0.72rem;
          letter-spacing: 0.08em;
        }
        .nav__lang:hover { border-color: var(--cyan); color: var(--cyan); }
        /* Play toggle: only meaningful with a real cursor, so it's hidden on
           touch devices where there's nothing to fly. */
        @media (pointer: coarse) {
          }
        @media (max-width: 1080px) {
          .nav__links,
          .nav__cta {
            display: none;
          }
          .nav__burger {
            display: inline-flex;
          }
        }

        .mobile-menu {
          position: fixed;
          inset: 0;
          z-index: 8900;
          background: rgba(6, 7, 11, 0.96);
          backdrop-filter: blur(20px);
          display: flex;
          align-items: center;
          justify-content: center;
          clip-path: circle(0% at calc(100% - 44px) 44px);
          transition: clip-path 0.7s var(--ease-power3-out);
          pointer-events: none;
        }
        .mobile-menu.is-open {
          clip-path: circle(150% at calc(100% - 44px) 44px);
          pointer-events: auto;
        }
        .mobile-menu nav {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          padding: var(--gutter);
          width: 100%;
        }
        .mobile-menu__link {
          display: flex;
          align-items: baseline;
          gap: 0.8rem;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(1.7rem, 8vw, 2.8rem);
          color: var(--ink);
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s var(--ease-power3-out), transform 0.7s var(--ease-power3-out), color 0.7s var(--ease-power3-out);
          letter-spacing: -0.02em;
        }
        .mobile-menu.is-open .mobile-menu__link {
          opacity: 1;
          transform: none;
        }
        .mobile-menu__link:hover {
          color: var(--cyan);
        }
        .mobile-menu__idx {
          font-family: var(--font-mono);
          font-size: 0.9rem;
          color: var(--ink-mute);
        }
        .mobile-menu__link--btn {
          text-align: left;
          padding: 0;
        }
      `}</style>
    </>
  );
};

export default Navbar;
