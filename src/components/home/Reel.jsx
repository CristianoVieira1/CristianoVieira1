import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { IconArrowUpRight } from '@tabler/icons-react';
import { resolveAssetPath } from '@/components/utils/paths';
import { useGetProjects } from '@/hooks/useGetProjects';
import { FINALE, REEL_IDS } from '@/data/home';
import { useT } from '@/i18n/LanguageContext';

/** Rolagem vertical vira um travelling horizontal pelos projetos, como um rolo de filme. */
const Reel = () => {
  const t = useT();
  const navigate = useNavigate();
  const still = useReducedMotion();
  const { projects } = useGetProjects();
  const shown = useMemo(
    () => REEL_IDS.map(id => projects.find(p => p.id === id)).filter(Boolean),
    [projects]
  );
  const section = useRef(null);
  const track = useRef(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const node = track.current;
    const read = () => setDistance(Math.max(0, node.scrollWidth - window.innerWidth));
    const observer = new ResizeObserver(read);
    observer.observe(node);
    window.addEventListener('resize', read);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', read);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: 0.35 });
  const x = useTransform(p, v => -v * distance);

  // Quem navega por teclado leva a rolagem até o quadro que recebeu o foco.
  const reveal = event => {
    if (still || !event.currentTarget.matches(':focus-visible')) return;
    const card = event.currentTarget;
    const at = Math.min(1, Math.max(0, (card.offsetLeft - 40) / (distance || 1)));
    const node = section.current;
    window.scrollTo(0, node.offsetTop + at * (node.offsetHeight - window.innerHeight));
  };

  return (
    <section
      className={`hm-reel${still ? ' is-still' : ''}`}
      ref={section}
      style={still ? undefined : { height: `calc(100vh + ${distance}px)` }}
    >
      <div className="hm-pin">
        <h2 className="section-title container">{t(FINALE.reel)}</h2>
        <motion.ul className="hm-reel__track" ref={track} style={still ? undefined : { x }}>
          {shown.map(project => (
            <li key={project.id}>
              <button
                type="button"
                onFocus={reveal}
                onClick={() => navigate(`/projects?project=${project.id}`)}
              >
                <span className="hm-reel__frame">
                  <img
                    src={resolveAssetPath(project.image)}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <b className="display">{project.title}</b>
                <span className="hm-reel__text">{project.description}</span>
              </button>
            </li>
          ))}
          <li className="hm-reel__all">
            <button
              type="button"
              className="btn"
              onFocus={reveal}
              onClick={() => navigate('/projects')}
            >
              <span>{t(FINALE.all)}</span>
              <IconArrowUpRight size={18} />
            </button>
          </li>
        </motion.ul>
        {!still && (
          <span className="hm-reel__rail" aria-hidden="true">
            <motion.i style={{ scaleX: p }} />
          </span>
        )}
      </div>
    </section>
  );
};

export default Reel;
