import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { IconArrowLeft } from '@tabler/icons-react';
import { DEMO_SITES } from '@/data/home';
import { pauseSmoothScroll, resumeSmoothScroll } from '@/components/core/SmoothScroll';
import { useT } from '@/i18n/LanguageContext';

/** A demonstração em tela cheia, sem sair do site. */
const DemoViewer = ({ demo, onClose }) => {
  const t = useT();
  const [ready, setReady] = useState(false);
  const closeRef = useRef(null);
  const latestClose = useRef(onClose);
  latestClose.current = onClose;

  useEffect(() => {
    const previousFocus = document.activeElement;
    const root = document.getElementById('root');
    const onKey = e => e.key === 'Escape' && latestClose.current();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    document.body.classList.add('demo-open');
    pauseSmoothScroll();
    closeRef.current?.focus({ preventScroll: true });
    root.inert = true;
    root.style.visibility = 'hidden'; // o site por trás não gasta nada enquanto isso
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      document.body.classList.remove('demo-open');
      root.inert = false;
      root.style.visibility = '';
      resumeSmoothScroll();
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, []);

  // A demonstração tem o próprio "Voltar ao site", para quem a abre direto.
  // Aqui dentro ele abriria o site dentro do site; a barra de cima já faz isso.
  const onLoad = e => {
    const back = e.currentTarget.contentDocument?.querySelector('a[href="/#teste"]');
    if (back) back.style.display = 'none';
    setReady(true);
  };

  return createPortal(
    <div
      className="demo-view"
      role="dialog"
      aria-modal="true"
      aria-label={demo.name}
      data-lenis-prevent
    >
      <header className="demo-view__bar">
        <button type="button" ref={closeRef} onClick={onClose}>
          <IconArrowLeft size={18} /> {t(DEMO_SITES.back)}
        </button>
        <b className="display">{demo.name}</b>
      </header>
      <div className="demo-view__stage">
        {!ready && <p role="status">{t(DEMO_SITES.loading)}</p>}
        <iframe
          className={ready ? 'is-ready' : undefined}
          src={demo.src ?? `/demos/${demo.id}/index.html`}
          title={demo.name}
          onLoad={onLoad}
        />
      </div>
    </div>,
    document.body
  );
};

export default DemoViewer;
