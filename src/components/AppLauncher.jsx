import { useEffect, useRef, useState } from 'react';
import { APPS, CURRENT_APP } from '../config/apps';
import './AppLauncher.css';

const DotsIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    {[5, 12, 19].flatMap((y) => [5, 12, 19].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.1" fill="currentColor" />))}
  </svg>
);

/** 9-dots menu linking to the other Lackoff apps. */
const AppLauncher = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const apps = APPS.filter((a) => a.key !== CURRENT_APP);

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  return (
    <div className="launcher" ref={ref}>
      <button className="launcher__btn" onClick={() => setOpen((o) => !o)} aria-label="Lackoff apps" aria-expanded={open} title="Lackoff apps">
        <DotsIcon />
      </button>
      {open && (
        <div className="launcher__menu" role="menu">
          <div className="launcher__grid">
            {apps.map((app) => (
              <a key={app.key} className="launcher__app" href={app.url} target="_blank" rel="noopener noreferrer" role="menuitem" onClick={() => setOpen(false)}>
                <img src={app.icon} alt="" />
                <span>{app.name}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AppLauncher;
