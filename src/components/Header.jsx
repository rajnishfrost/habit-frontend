import { useState, useEffect } from 'react';

function Header({ totalHabits, progress }) {
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is mobile or tablet
    const checkMobile = () => {
      const userAgent = navigator.userAgent || navigator.vendor || window.opera;
      const mobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent.toLowerCase());
      setIsMobile(mobile);
      return mobile;
    };

    // Check if already installed
    const isInstalled = () => {
      // Check if app is in standalone mode (installed)
      return window.matchMedia('(display-mode: standalone)').matches ||
             window.navigator.standalone === true;
    };

    // Check if user has dismissed the prompt before
    const isDismissed = localStorage.getItem('installPromptDismissed') === 'true';

    // Only show on mobile if not installed and not dismissed
    if (checkMobile() && !isInstalled() && !isDismissed) {
      setShowInstallPrompt(true);
    }

    // Listen for beforeinstallprompt event
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      if (checkMobile() && !isInstalled() && !isDismissed) {
        setShowInstallPrompt(true);
      }
    };

    // Listen for app installed event
    const handleAppInstalled = () => {
      setShowInstallPrompt(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      // For iOS or browsers that don't support install prompt
      // Show manual instructions
      alert('To install this app:\n\niPhone/iPad: Tap the Share button and select "Add to Home Screen"\n\nAndroid: Tap the menu (⋮) and select "Add to Home screen" or "Install app"');
      return;
    }

    // Show the install prompt
    deferredPrompt.prompt();

    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      console.log('User accepted the install prompt');
      setShowInstallPrompt(false);
    }

    // Clear the deferred prompt
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowInstallPrompt(false);
    localStorage.setItem('installPromptDismissed', 'true');
  };

  // Function to reset the install prompt (for debugging)
  // You can call this from browser console: window.resetInstallPrompt()
  useEffect(() => {
    window.resetInstallPrompt = () => {
      localStorage.removeItem('installPromptDismissed');
      window.location.reload();
    };
    return () => {
      delete window.resetInstallPrompt;
    };
  }, []);

  return (
    <header className="header">
      {showInstallPrompt && isMobile && (
        <div className="install-prompt">
          <button className="install-btn" onClick={handleInstallClick}>
            📱 Add to Home Screen
          </button>
          <button className="dismiss-btn" onClick={handleDismiss} title="Dismiss">
            ✕
          </button>
        </div>
      )}

      <h1>My Habits</h1>
      <div className="stats">
        <div className="stat-box">
          <span className="stat-label">Total Habits</span>
          <span className="stat-value">{totalHabits}</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Today's Progress</span>
          <span className="stat-value">{progress}%</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
