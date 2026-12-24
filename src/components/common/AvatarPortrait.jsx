import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { resolveAssetPath } from '@/components/utils/paths';
import { useUIMode } from '@/components/core/uiModeContext';
import { PERSON } from '@/data/profile';

/** Avatar em círculo, com anel de luz que gira e inclinação que segue o cursor. */
const AvatarPortrait = ({ alt }) => {
  const { recruiter, revealed } = useUIMode();
  const still = useReducedMotion() || recruiter;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // A câmera se aproxima enquanto a pessoa rola a página.
  const zoom = useTransform(scrollYProgress, [0, 1], [1, 1.22]);

  const tilt = e => {
    if (still || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    e.currentTarget.style.setProperty('--ry', `${x * 16}deg`);
    e.currentTarget.style.setProperty('--rx', `${-y * 16}deg`);
  };
  const flat = e => {
    e.currentTarget.style.setProperty('--ry', '0deg');
    e.currentTarget.style.setProperty('--rx', '0deg');
  };

  return (
    <div className="avatar" ref={ref} onPointerMove={tilt} onPointerLeave={flat}>
      <div className="avatar__disc">
        <motion.div
          className="avatar__iris"
          initial={still ? false : { clipPath: 'circle(0% at 50% 42%)' }}
          animate={still || revealed ? { clipPath: 'circle(75% at 50% 42%)' } : undefined}
          transition={{ duration: 1.7, delay: 0.35, ease: [0.65, 0, 0.2, 1] }}
        >
          <motion.img
            src={resolveAssetPath(PERSON.avatar)}
            alt={alt}
            width="988"
            height="988"
            decoding="async"
            style={still ? undefined : { scale: zoom }}
          />
          <span className="avatar__sweep" aria-hidden="true" />
        </motion.div>
      </div>
      <style>{`
        .avatar {
          --rx: 0deg;
          --ry: 0deg;
          position: relative;
          aspect-ratio: 1;
          perspective: 900px;
        }
        .avatar__disc {
          position: relative;
          height: 100%;
          padding: 7px;
          border-radius: 50%;
          box-shadow: 0 0 70px rgba(255, 138, 61, 0.35);
          transform: rotateX(var(--rx)) rotateY(var(--ry));
          transition: transform 0.6s var(--ease-out);
        }
        .avatar__disc::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: conic-gradient(#ff8a3d, #ffd7b0, #ff8a3d 35%, #8a3c0c 60%, #ff8a3d);
          animation: avatar-ring 9s linear infinite;
        }
        .avatar__iris {
          position: relative;
          height: 100%;
          border-radius: 50%;
          background: #0b0d18;
          overflow: hidden;
        }
        .avatar__sweep {
          position: absolute;
          inset: -20% -60%;
          background: linear-gradient(105deg, transparent 44%, rgba(255, 215, 176, 0.38) 50%, transparent 56%);
          transform: translateX(-70%);
          animation: avatar-sweep 7s 2s var(--ease-sine-in-out) infinite both;
          pointer-events: none;
        }
        @keyframes avatar-sweep {
          0% { transform: translateX(-70%); }
          28%, 100% { transform: translateX(70%); }
        }
        .avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        @keyframes avatar-ring { to { transform: rotate(360deg); } }
        body.recruiter-mode .avatar__disc::before { animation: none; }
        body.recruiter-mode .avatar__sweep { display: none; }
        @media (prefers-reduced-motion: reduce) { .avatar__sweep { display: none; } }
      `}</style>
    </div>
  );
};

export default AvatarPortrait;
