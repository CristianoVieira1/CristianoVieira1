import { resolveAssetPath } from '@/components/utils/paths';
import { useUIMode } from '@/components/core/uiModeContext';
import { PERSON } from '@/data/profile';

/** Avatar em círculo, com anel de luz que gira e inclinação que segue o cursor. */
const AvatarPortrait = ({ alt }) => {
  const { recruiter } = useUIMode();

  const tilt = e => {
    if (recruiter || e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
    <div className="avatar" onPointerMove={tilt} onPointerLeave={flat}>
      <div className="avatar__disc">
        <img
          src={resolveAssetPath(PERSON.avatar)}
          alt={alt}
          width="988"
          height="988"
          decoding="async"
        />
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
        .avatar img {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
        }
        @keyframes avatar-ring { to { transform: rotate(360deg); } }
        body.recruiter-mode .avatar__disc::before { animation: none; }
      `}</style>
    </div>
  );
};

export default AvatarPortrait;
