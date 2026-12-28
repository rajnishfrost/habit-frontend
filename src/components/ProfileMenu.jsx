import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { navigate } from '../utils/route';
import AppLauncher from './AppLauncher';

const initials = (user) =>
  (user?.name || user?.email || '?')
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0].toUpperCase())
    .join('');

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const GearIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </Icon>
);

const LogoutIcon = () => (
  <Icon>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </Icon>
);

/** Right side of the top bar: 9-dots app launcher and the account menu, as in Lackoff and Storage. */
function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const ref = useRef(null);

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

  const run = (fn) => () => {
    setOpen(false);
    fn();
  };

  return (
    <div className="topbar-actions">
      <AppLauncher />
      <div className="account" ref={ref}>
        <button className="account__avatar" onClick={() => setOpen((o) => !o)} aria-label="Account" aria-expanded={open} title={user?.name || 'Account'}>
          {initials(user)}
        </button>

        {open && (
          <div className="account__menu" role="menu">
            <div className="account__head">
              <div className="account__avatar account__avatar--lg">{initials(user)}</div>
              <div className="account__who">
                <strong>{user?.name || 'Account'}</strong>
                <span>{user?.email || ''}</span>
              </div>
            </div>
            <div className="account__sep" />
            <button role="menuitem" className="account__item" onClick={run(() => navigate('/settings'))}>
              <GearIcon /> Settings
            </button>
            <button role="menuitem" className="account__item" onClick={run(logout)}>
              <LogoutIcon /> Log out
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfileMenu;
