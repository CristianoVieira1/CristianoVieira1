import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import DemoReel from '@/components/home/DemoReel';
import DemoViewer from '@/components/home/DemoViewer';
import { DEMO_SITES } from '@/data/home';
import { useT } from '@/i18n/LanguageContext';

const Demos = ({ onReel, onOpen }) => {
  const t = useT();
  // A demonstração aberta fica no endereço: o "voltar" do navegador a fecha.
  const [params, setParams] = useSearchParams();
  const active = DEMO_SITES.items.find(demo => demo.id === params.get('demo'));
  const isOpen = Boolean(active);
  useEffect(() => onOpen?.(isOpen), [isOpen, onOpen]);
  const close = () =>
    setParams(
      prev => {
        const next = new URLSearchParams(prev);
        next.delete('demo');
        return next;
      },
      { replace: true }
    );

  return (
    <section className="section hm-demos" id="teste">
      <div className="hm-demos__head">
        <span className="hm-demos__badge" data-reveal>
          {DEMO_SITES.items.length} {t(DEMO_SITES.badge)}
        </span>
        <h2 className="section-title" data-reveal>
          {t(DEMO_SITES.title)}
        </h2>
        <p className="hm-demos__lead" data-reveal>
          {t(DEMO_SITES.lead)}
        </p>
      </div>
      <DemoReel paused={isOpen} onScreenChange={onReel} />
      <p className="hm-demos__note">{t(DEMO_SITES.note)}</p>
      {active && <DemoViewer key={active.id} demo={active} onClose={close} />}
    </section>
  );
};

export default Demos;
