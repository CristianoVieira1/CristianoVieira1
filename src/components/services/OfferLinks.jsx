import { Link } from 'react-router-dom';
import { IconArrowUpRight } from '@tabler/icons-react';
import { OFFERS } from '@/data/services';
import { useT } from '@/i18n/LanguageContext';

/** Lista dos serviços. Com `onPick` cada linha é um botão; sem ele, um link. */
const OfferLinks = ({ onPick }) => {
  const t = useT();
  return (
    <div>
      {OFFERS.map((offer, i) => {
        const Row = onPick ? 'button' : Link;
        const action = onPick
          ? { type: 'button', onClick: () => onPick(offer.id) }
          : { to: '/servicos' };
        return (
          <Row
            key={offer.id}
            {...action}
            className="home-offer"
            data-reveal
            data-reveal-delay={i * 80}
          >
            <span className="home-offer__name display">{t(offer.name)}</span>
            <IconArrowUpRight size={26} />
          </Row>
        );
      })}
      <style>{`
        .home-offer {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 26px;
          align-items: center;
          gap: 1.5rem;
          width: 100%;
          padding: 1.7rem 0;
          border-top: 1px solid var(--line-strong);
          color: inherit;
          text-align: left;
        }
        .home-offer:last-of-type { border-bottom: 1px solid var(--line-strong); }
        .home-offer::before {
          content: '';
          position: absolute;
          inset: -1px calc(var(--gutter) * -0.5);
          border-radius: 18px;
          background: var(--grad-ice);
          clip-path: inset(50% 0 50% 0 round 18px);
          transition: clip-path 0.45s var(--ease-out);
        }
        .home-offer > * { position: relative; transition: transform 0.45s var(--ease-out), color 0.3s ease; }
        .home-offer__name { font-size: clamp(1.5rem, 4vw, 2.8rem); }
        .home-offer:hover::before, .home-offer:focus-visible::before { clip-path: inset(0 0 0 0 round 18px); }
        .home-offer:hover > *, .home-offer:focus-visible > * { color: #07080d; }
        .home-offer:hover .home-offer__name { transform: translateX(10px); }
        @media (max-width: 640px) { .home-offer { gap: 1rem; } }
      `}</style>
    </div>
  );
};

export default OfferLinks;
