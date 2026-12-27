import { Link, useSearchParams } from 'react-router-dom';
import { IconArrowRight } from '@tabler/icons-react';
import DemoViewer from '@/components/home/DemoViewer';
import { DEMO_SITES } from '@/data/home';
import { useT } from '@/i18n/LanguageContext';

/** O brilho do cartão acompanha o ponteiro. */
const shine = e => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - box.top}px`);
};

const Demos = () => {
  const t = useT();
  // A demonstração aberta fica no endereço: o "voltar" do navegador a fecha.
  const [params, setParams] = useSearchParams();
  const active = DEMO_SITES.items.find(demo => demo.id === params.get('demo'));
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
    <section className="section container hm-demos" id="teste">
      <h2 className="section-title" data-reveal>
        {t(DEMO_SITES.title)}
      </h2>
      <p className="hm-demos__lead" data-reveal>
        {t(DEMO_SITES.lead)}
      </p>
      <div className="hm-demos__grid">
        {DEMO_SITES.items.map(demo => (
          <Link key={demo.id} className="hm-demo" to={`?demo=${demo.id}`} onPointerMove={shine}>
            <img src={`/images/demos/${demo.id}.webp`} alt="" loading="lazy" />
            <b className="display">{demo.name}</b>
            <span>{t(demo.text)}</span>
            <em>
              {t(DEMO_SITES.open)} <IconArrowRight size={18} />
            </em>
          </Link>
        ))}
      </div>
      <p className="hm-demos__note">{t(DEMO_SITES.note)}</p>
      {active && <DemoViewer key={active.id} demo={active} onClose={close} />}
    </section>
  );
};

export default Demos;
