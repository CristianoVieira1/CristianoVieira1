import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IconX, IconArrowUpRight, IconArrowLeft, IconArrowRight } from '@tabler/icons-react';
import { resolveAssetPath } from '@/components/utils/paths';
import { pauseSmoothScroll, resumeSmoothScroll } from '@/components/core/SmoothScroll';
import { useAssistant } from '@/components/assistant/assistantContext';
import { useT } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';
import '@/styles/showcase.css';

const pad = n => String(n).padStart(2, '0');

/** Palco: a imagem inteira, numa moldura que inclina com o mouse e é varrida por luz. */
const Stage = ({ project }) => {
  const [err, setErr] = useState(false);
  const ref = useRef(null);
  const img = err || !project.image ? project.fallbackImage : resolveAssetPath(project.image);

  const tilt = e => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
    el.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 7}deg`);
  };
  const rest = () => {
    ref.current?.style.setProperty('--rx', '0deg');
    ref.current?.style.setProperty('--ry', '0deg');
  };

  return (
    <div className="case__stage" onPointerMove={tilt} onPointerLeave={rest}>
      <div className="case__rings" aria-hidden="true">
        <i />
        <i />
      </div>
      <figure className="case__frame" ref={ref}>
        <img
          src={img}
          alt={project.imageAlt || project.title}
          decoding="async"
          onError={() => setErr(true)}
        />
        <span className="case__scan" aria-hidden="true" />
        <span className="case__corners" aria-hidden="true" />
      </figure>
    </div>
  );
};

const ProjectModal = ({ project, projects = [], onSelect, onClose }) => {
  const { openAssistant } = useAssistant();
  const t = useT();
  const touch = useRef(null);
  const open = Boolean(project);

  const total = projects.length;
  const index = project ? projects.findIndex(p => p.id === project.id) : -1;
  const step = dir => {
    if (total < 2 || index < 0) return;
    onSelect?.(projects[(index + dir + total) % total]);
  };

  // Guarda as funções mais recentes sem religar o efeito a cada renderização.
  const handlers = useRef({});
  handlers.current = { onClose, step };

  useEffect(() => {
    if (!open) return undefined;
    const onKey = e => {
      if (e.key === 'Escape') handlers.current.onClose();
      if (e.key === 'ArrowRight') handlers.current.step(1);
      if (e.key === 'ArrowLeft') handlers.current.step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    pauseSmoothScroll();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      resumeSmoothScroll();
    };
  }, [open]);

  const swipeEnd = e => {
    const start = touch.current;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
    touch.current = null;
  };

  const bg = project?.image ? resolveAssetPath(project.image) : project?.fallbackImage;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="case"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          data-lenis-prevent
          initial={{ clipPath: 'inset(50% 0% 50% 0%)', opacity: 0 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          exit={{ clipPath: 'inset(50% 0% 50% 0%)', opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          onTouchStart={e => {
            touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }}
          onTouchEnd={swipeEnd}
        >
          <div className="case__backdrop" key={`bg-${project.id}`} aria-hidden="true">
            <img src={bg} alt="" />
          </div>
          <div className="case__floor" aria-hidden="true" />

          <header className="case__top">
            <span className="case__hud">
              <b>{t(copy.projects.caseStudy)}</b>
              {index >= 0 && ` ${pad(index + 1)} / ${pad(total)}`}
            </span>
            <button
              type="button"
              className="case__round"
              onClick={onClose}
              aria-label={t(copy.projects.close)}
              autoFocus
            >
              <IconX size={22} />
            </button>
          </header>

          <div className="case__scroll" key={project.id} data-lenis-prevent>
            <Stage project={project} />

            <div className="case__info">
              <div className="case__text">
                <p className="case__meta">
                  <span>{t(copy.projects.cats[project.category]) || project.category}</span>
                  {project.date && <span>{project.date}</span>}
                </p>

                <h2 className="case__title display">
                  {project.title.split(' ').map((word, i) => (
                    <span key={`${word}-${i}`} style={{ '--i': i }}>
                      {word}{' '}
                    </span>
                  ))}
                </h2>

                <p className="case__desc">{project.longDescription || project.description}</p>

                {project.features?.length > 0 && (
                  <>
                    <span className="case__label">{t(copy.projects.highlights)}</span>
                    <ol className="case__features">
                      {project.features.map((f, i) => (
                        <li key={f} style={{ '--i': i }}>
                          <em>{pad(i + 1)}</em>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ol>
                  </>
                )}

                <ul className="case__tech">
                  {(project.technologies || []).map((tech, i) => (
                    <li key={tech} style={{ '--i': i }}>
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="case__actions">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => {
                    onClose();
                    openAssistant(
                      project.category === 'mobile' ? { preset: { type: 'app' } } : undefined
                    );
                  }}
                >
                  <span>{t(copy.projects.wantOne)}</span>
                  <IconArrowUpRight size={17} />
                </button>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--ghost"
                  >
                    <span>{t(copy.projects.live)}</span>
                    <IconArrowUpRight size={17} />
                  </a>
                )}
              </div>
            </div>
          </div>

          {total > 1 && index >= 0 && (
            <nav className="case__nav">
              <button
                type="button"
                className="case__round"
                onClick={() => step(-1)}
                aria-label={t(copy.projects.prev)}
              >
                <IconArrowLeft size={20} />
              </button>
              <div className="case__track">
                {projects.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    className={i === index ? 'is-on' : undefined}
                    onClick={() => onSelect?.(p)}
                    aria-label={p.title}
                    aria-current={i === index}
                  />
                ))}
              </div>
              <button
                type="button"
                className="case__round"
                onClick={() => step(1)}
                aria-label={t(copy.projects.next)}
              >
                <IconArrowRight size={20} />
              </button>
            </nav>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
