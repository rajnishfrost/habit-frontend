import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { ACCOUNT_SETTINGS_URL } from '../config/apps';
import { goBack } from '../utils/route';
import ProfileMenu from './ProfileMenu';

const initials = (user) =>
  (user?.name || user?.email || '?')
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0].toUpperCase())
    .join('');

const isInstalled = () =>
  window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

const Chevron = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

/** My Habits settings: account (opens Lackoff), theme and install. */
function SettingsPage() {
  const { user } = useAuth();
  const { currentTheme, themes, changeTheme } = useTheme();
  const [installed, setInstalled] = useState(isInstalled);
  const [showSteps, setShowSteps] = useState(false);

  useEffect(() => {
    const done = () => setInstalled(true);
    window.addEventListener('appinstalled', done);
    return () => window.removeEventListener('appinstalled', done);
  }, []);

  // Lackoff's profile page shows a "Back to My Habits" button that returns here.
  const openProfile = () => {
    const url = new URL(ACCOUNT_SETTINGS_URL);
    url.searchParams.set('return', `${window.location.origin}/settings`);
    window.location.assign(url.toString());
  };

  const install = async () => {
    const prompt = window.__installPrompt;
    if (!prompt) {
      setShowSteps((s) => !s);
      return;
    }
    prompt.prompt();
    const { outcome } = await prompt.userChoice;
    window.__installPrompt = null;
    if (outcome === 'accepted') setInstalled(true);
  };

  return (
    <div className="app settings-page">
      <Helmet>
        <title>Settings - My Habits</title>
      </Helmet>

      <div className="app-header-bar">
        <div className="settings-title">
          <button className="settings-back" onClick={() => goBack('/')} aria-label="Back to habits">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
          <h1>Settings</h1>
        </div>
        <ProfileMenu />
      </div>

      <section className="settings-section">
        <h2>Account</h2>
        <button className="settings-row settings-row--link" onClick={openProfile}>
          <span className="account__avatar account__avatar--lg">{initials(user)}</span>
          <span className="settings-row__text">
            <strong>Profile</strong>
            <span>{user?.name} · {user?.email}</span>
          </span>
          <Chevron />
        </button>
      </section>

      <section className="settings-section">
        <h2>Theme</h2>
        <div className="settings-themes" role="radiogroup" aria-label="Theme">
          {Object.entries(themes).map(([key, t]) => (
            <button
              key={key}
              role="radio"
              aria-checked={currentTheme === key}
              className={`settings-theme ${currentTheme === key ? 'is-active' : ''}`}
              onClick={() => changeTheme(key)}
            >
              <span className="settings-theme__swatch" style={{ background: t.colors.bgColor, borderColor: t.colors.borderColor }}>
                <span style={{ background: t.colors.cardBg }} />
                <span style={{ background: t.colors.primaryColor }} />
              </span>
              {t.name}
            </button>
          ))}
        </div>
      </section>

      <section className="settings-section">
        <h2>App</h2>
        <button className="settings-row settings-row--link" onClick={install} disabled={installed}>
          <span className="settings-row__icon">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
              <line x1="12" y1="18" x2="12.01" y2="18" />
            </svg>
          </span>
          <span className="settings-row__text">
            <strong>Add to Home Screen</strong>
            <span>{installed ? 'Already installed on this device' : 'Open My Habits like an app, in one tap'}</span>
          </span>
          {!installed && <Chevron />}
        </button>
        {showSteps && !installed && (
          <div className="settings-steps">
            <p><strong>iPhone / iPad:</strong> tap the Share button, then “Add to Home Screen”.</p>
            <p><strong>Android:</strong> open the browser menu (⋮), then “Install app” or “Add to Home screen”.</p>
            <p><strong>Desktop:</strong> click the install icon in the address bar.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default SettingsPage;
