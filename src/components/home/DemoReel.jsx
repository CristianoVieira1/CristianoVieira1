import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { IconArrowLeft, IconArrowRight, IconPlayerPlayFilled } from '@tabler/icons-react';
import { reelFlow } from '@/components/three/reelFlow';
import { PERSON } from '@/data/profile';
import { DEMO_SITES } from '@/data/home';
import { useT } from '@/i18n/LanguageContext';

/*
 * Carrossel em arco: os cartões andam sozinhos para a esquerda, podem ser arrastados,
 * e viram de leve nas bordas, como se estivessem dentro de um cilindro.
 *
 * Para ficar leve: a cada quadro só muda o transform (a placa de vídeo resolve), e
 * toca um único vídeo por vez, o do cartão do meio ou o que está sob o ponteiro.
 */
const PITCH = 196; // distância entre cartões
const SPEED = 30; // por segundo
const mod = (v, n) => ((v % n) + n) % n;
/** Quantos px vale uma unidade do quadro. No celular os cartões ficam maiores. */
const scale = width => (width <= 820 ? width / 400 : Math.min(width / 1440, 1.35));

// duas voltas das demonstrações: o bastante para cobrir telas largas sem buraco
const CARDS = [...DEMO_SITES.items, ...DEMO_SITES.items];

const DemoReel = ({ paused, onScreenChange }) => {
  const t = useT();
  const wrap = useRef(null);
  const state = useRef({
    offset: 0,
    velocity: 0,
    glide: 0,
    speed: 1,
    drag: null,
    hover: false,
    focus: false,
    moved: false,
  });
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const box = wrap.current;
    const cards = [...box.children];
    const videos = cards.map(card => card.querySelector('video'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const s = state.current;
    let width = box.clientWidth;
    let frame = 0;
    let last = null;
    let onScreen = false;

    let u = scale(width);
    let playing = -1;

    // tamanhos só mudam quando a tela muda, nunca durante a animação
    const measure = () => {
      u = scale(width);
      box.style.height = `${360 * u}px`;
      box.style.setProperty('--u', `${u}px`);
    };

    const play = index => {
      if (index === playing) return;
      if (videos[playing]) {
        videos[playing].pause();
        cards[playing].classList.remove('is-playing');
      }
      playing = index;
      const video = videos[index];
      if (!video) return;
      if (!video.src) video.src = video.dataset.src;
      video.play().catch(() => {});
    };

    const draw = () => {
      reelFlow.offset = s.offset / 1440;
      const cx = width / 2;
      const w = 176 * u;
      const h = 300 * u;
      const total = PITCH * u * cards.length;
      let nearest = -1;
      let best = Infinity;
      cards.forEach((card, i) => {
        const x = mod(i * PITCH * u - s.offset * u + total / 2, total) - total / 2;
        const d = Math.max(-1.3, Math.min(1.3, x / (706 * u)));
        const left = cx + x * (1 + 0.06 * d * d) - w / 2;
        const top = (360 * u - h) / 2 - 10 * u * d * d;
        card.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0) perspective(${900 * u}px) rotateY(${(-22 * d).toFixed(2)}deg) scale(${(1 + 0.1 * d * d).toFixed(3)})`;
        if (Math.abs(x) < best) {
          best = Math.abs(x);
          nearest = i;
        }
      });
      const allowed = onScreen && !pausedRef.current && !reduce.matches && !document.hidden;
      play(allowed ? (s.over >= 0 ? s.over : nearest) : -1);
    };

    const tick = now => {
      const dt = last === null ? 0 : Math.min(0.1, (now - last) / 1000);
      last = now;
      const still = s.hover || s.focus || s.drag || pausedRef.current || reduce.matches;
      // para e volta a andar com suavidade
      s.speed += ((still ? 0 : 1) - s.speed) * Math.min(1, dt * 5);
      if (!s.drag) {
        if (Math.abs(s.velocity) > 1) {
          s.offset += s.velocity * dt;
          s.velocity *= 0.05 ** dt;
        } else s.velocity = 0;
        const step = s.glide * Math.min(1, dt * 7); // setas e foco pelo teclado
        s.offset += step;
        s.glide -= step;
        if (!reduce.matches) s.offset += SPEED * s.speed * dt;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame) return;
      last = null;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      play(-1);
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        onScreen ? start() : stop();
      },
      { rootMargin: '200px 0px' }
    );
    const sized = new ResizeObserver(() => {
      width = box.clientWidth;
      measure();
      draw();
    });
    // rolagem lateral do touchpad move o carrossel
    const onWheel = e => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      s.offset += e.deltaX / scale(width);
    };

    // o vídeo só aparece quando já tem imagem, para não piscar
    const onPlaying = e => e.currentTarget.parentElement.classList.add('is-playing');
    videos.forEach(v => v.addEventListener('playing', onPlaying));

    measure();
    draw();
    seen.observe(box);
    sized.observe(box);
    box.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      stop();
      seen.disconnect();
      sized.disconnect();
      videos.forEach(v => v.removeEventListener('playing', onPlaying));
      box.removeEventListener('wheel', onWheel);
    };
  }, []);

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => {
      reelFlow.box = entry.isIntersecting ? entry.target : null;
      onScreenChange?.(entry.isIntersecting);
    });
    seen.observe(wrap.current);
    return () => {
      seen.disconnect();
      reelFlow.box = null;
      onScreenChange?.(false);
    };
  }, [onScreenChange]);

  const onPointerDown = e => {
    if (e.button !== 0) return;
    const s = state.current;
    s.drag = { id: e.pointerId, start: e.clientX, x: e.clientX, time: performance.now() };
    s.velocity = 0;
    s.glide = 0;
    s.moved = false;
  };
  const onPointerMove = e => {
    const s = state.current;
    if (!s.drag || e.pointerId !== s.drag.id) return;
    // só vira arrasto depois de alguns pixels, para o toque continuar abrindo a demonstração
    if (!s.moved && Math.abs(e.clientX - s.drag.start) < 6) return;
    if (!s.moved) {
      s.moved = true;
      wrap.current.setPointerCapture(e.pointerId);
      wrap.current.classList.add('is-dragging');
    }
    const now = performance.now();
    const dx = (e.clientX - s.drag.x) / scale(wrap.current.clientWidth);
    s.offset -= dx;
    s.velocity = (-dx / Math.max(1, now - s.drag.time)) * 1000;
    s.drag.x = e.clientX;
    s.drag.time = now;
  };
  const onPointerEnd = () => {
    const s = state.current;
    if (!s.drag) return;
    if (performance.now() - s.drag.time > 100) s.velocity = 0;
    s.drag = null;
    wrap.current.classList.remove('is-dragging');
  };

  /** Traz para o centro o cartão focado pelo teclado. */
  const onFocus = (e, i) => {
    if (!e.currentTarget.matches(':focus-visible')) return;
    const s = state.current;
    const total = PITCH * CARDS.length;
    s.focus = true;
    s.velocity = 0;
    s.glide = mod(i * PITCH - s.offset + total / 2, total) - total / 2;
  };

  const step = direction => {
    state.current.velocity = 0;
    state.current.glide += direction * PITCH;
  };

  const message = encodeURIComponent(t(DEMO_SITES.message));

  return (
    <>
      <div
        ref={wrap}
        className="hm-arc"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerEnter={e => e.pointerType === 'mouse' && (state.current.hover = true)}
        onPointerLeave={e => {
          state.current.hover = false;
          state.current.over = -1;
          if (!state.current.moved) onPointerEnd(e);
        }}
        onClickCapture={e => {
          // soltar depois de arrastar não abre nada
          if (state.current.moved && e.detail !== 0) e.preventDefault();
        }}
      >
        {CARDS.map((demo, i) => {
          const copy = i >= DEMO_SITES.items.length;
          return (
            <Link
              key={`${demo.id}-${i}`}
              className="hm-arc__card"
              to={`?demo=${demo.id}`}
              draggable={false}
              tabIndex={copy ? -1 : undefined}
              aria-hidden={copy || undefined}
              aria-label={`${t(DEMO_SITES.open)}: ${demo.name}. ${t(demo.text)}`}
              onPointerEnter={e => e.pointerType === 'mouse' && (state.current.over = i)}
              onFocus={e => onFocus(e, i)}
              onBlur={() => (state.current.focus = false)}
            >
              <img src={`/videos/demos/${demo.id}.webp`} alt="" loading="lazy" draggable={false} />
              <video
                data-src={`/videos/demos/${demo.id}.mp4`}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
              />
              <span className="hm-arc__label">
                <IconPlayerPlayFilled size={12} />
                <b>{demo.name}</b>
              </span>
            </Link>
          );
        })}
      </div>

      <div className="hm-arc__actions">
        <button type="button" onClick={() => step(-1)} aria-label={t(DEMO_SITES.previous)}>
          <IconArrowLeft size={20} />
        </button>
        <span className="hm-arc__ring">
          <a href={`${PERSON.whatsappUrl}?text=${message}`} target="_blank" rel="noreferrer">
            {t(DEMO_SITES.cta)}
          </a>
        </span>
        <button type="button" onClick={() => step(1)} aria-label={t(DEMO_SITES.next)}>
          <IconArrowRight size={20} />
        </button>
      </div>
    </>
  );
};

export default DemoReel;
