import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { TIDY } from '@/data/home';
import { useT } from '@/i18n/LanguageContext';

// No celular o quadro é mais alto e os cartões mais estreitos, para o texto seguir legível.
const WIDE = { w: 900, h: 460, chip: 260, high: 92, left: 24, col: 296, top: 92, row: 112 };
const NARROW = { w: 390, h: 500, chip: 118, high: 108, left: 10, col: 126, top: 76, row: 132 };

/** Escolhe o quadro e a escala que cabem na tela. */
const useFit = () => {
  const read = () => {
    const board = window.innerWidth < 760 ? NARROW : WIDE;
    const scale = Math.min(
      1.25,
      (window.innerWidth - 16) / board.w,
      (window.innerHeight * 0.66) / board.h
    );
    return { board, scale };
  };
  const [fit, setFit] = useState(read);
  useEffect(() => {
    const onResize = () => setFit(read());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return fit;
};

const Chip = ({ chip, board, progress, order, still }) => {
  const t = useT();
  const [x0, y0, turn] = chip.at;
  const range = [0.14 + order * 0.025, 0.5 + order * 0.025];
  const from = [
    (x0 * (board.w - board.chip)) / (WIDE.w - WIDE.chip),
    (y0 * (board.h - board.high)) / (WIDE.h - WIDE.high),
  ];
  const to = [board.left + chip.col * board.col, board.top + chip.row * board.row];
  const x = useTransform(progress, range, [from[0], to[0]]);
  const y = useTransform(progress, range, [from[1], to[1]]);
  const rotate = useTransform(progress, range, [turn, 0]);
  const size = { width: board.chip, height: board.high };
  const style = still ? { ...size, x: to[0], y: to[1] } : { ...size, x, y, rotate };
  return (
    <motion.li className={`hm-chip hm-chip--${chip.kind}`} style={style}>
      {t(chip.text)}
    </motion.li>
  );
};

/** Recados soltos viram um painel organizado conforme a rolagem. */
const Tidy = () => {
  const t = useT();
  const ref = useRef(null);
  const still = useReducedMotion();
  const { board, scale } = useFit();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 100, damping: 26, mass: 0.35 });
  const panel = useTransform(p, [0.3, 0.72], [0, 1]);
  const panelScale = useTransform(p, [0.3, 0.72], [0.94, 1]);
  const before = useTransform(p, [0.3, 0.45], [1, 0]);
  const after = useTransform(p, [0.55, 0.72], [0, 1]);

  return (
    <section className={`hm-tidy${still ? ' is-still' : ''}`} ref={ref}>
      <div className="hm-pin">
        <h2 className="display hm-tidy__title">
          {!still && <motion.span style={{ opacity: before }}>{t(TIDY.before)}</motion.span>}
          <motion.span style={{ opacity: still ? 1 : after }}>{t(TIDY.after)}</motion.span>
        </h2>
        <div className="hm-board" style={{ width: board.w * scale, height: board.h * scale }}>
          <div style={{ width: board.w, height: board.h, transform: `scale(${scale})` }}>
            <motion.div
              className="hm-panel"
              style={still ? undefined : { opacity: panel, scale: panelScale }}
            >
              {TIDY.columns.map(column => (
                <b key={column.pt}>{t(column)}</b>
              ))}
            </motion.div>
            <ul>
              {TIDY.chips.map((chip, i) => (
                <Chip
                  key={`${chip.text.pt}-${board.w}`}
                  board={board}
                  chip={chip}
                  order={i}
                  progress={p}
                  still={still}
                />
              ))}
            </ul>
          </div>
        </div>
        <p className="hm-tidy__note">{t(TIDY.note)}</p>
      </div>
    </section>
  );
};

export default Tidy;
