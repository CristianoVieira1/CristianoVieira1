/** Ilustração em movimento de cada serviço. Decorativa: só CSS, sem estado. */
const OfferScene = ({ kind }) => {
  if (kind === 'site') {
    return (
      <div className="os os--site" aria-hidden="true">
        <div className="os-desk">
          <div className="os-page">
            <b />
            <i />
            <i />
            <u />
            <div>
              <s />
              <s />
              <s />
            </div>
            <b />
            <i />
            <i />
          </div>
        </div>
        <div className="os-phone">
          <div className="os-page">
            <b />
            <i />
            <i />
            <u />
            <s />
            <s />
            <b />
            <i />
          </div>
        </div>
      </div>
    );
  }
  if (kind === 'system') {
    return (
      <div className="os os--system" aria-hidden="true">
        <div className="os-sheet">
          {Array.from({ length: 24 }, (_, i) => (
            <i key={i} style={{ '--n': i }} />
          ))}
        </div>
        <div className="os-panel">
          <div className="os-bars">
            {[46, 72, 58, 90, 66, 100].map((h, i) => (
              <i key={h} style={{ '--h': `${h}%`, '--n': i }} />
            ))}
          </div>
          <div className="os-rows">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="os os--app" aria-hidden="true">
      {[0, 1, 2].map(n => (
        <div key={n} className="os-phone" style={{ '--n': n }}>
          <div className={`os-screen os-screen--${n}`}>
            <b />
            <i />
            <i />
            <i />
            <u />
          </div>
        </div>
      ))}
    </div>
  );
};

export default OfferScene;
