import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

function ProfileMenu({ onShowProfile, onShowInstallPrompt, onShowThemes }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const { user, logout } = useAuth();
  const dropdownRef = useRef(null);

  // Get first letter of first name
  const getInitial = () => {
    if (user?.name) {
      return user.name.charAt(0).toUpperCase();
    }
    return 'U';
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDropdown]);

  const handleProfileClick = () => {
    setShowDropdown(false);
    onShowProfile();
  };

  const handleInstallClick = () => {
    setShowDropdown(false);
    onShowInstallPrompt();
  };

  const handleThemesClick = () => {
    setShowDropdown(false);
    onShowThemes();
  };

  const handleLogout = () => {
    setShowDropdown(false);
    logout();
  };

  return (
    <div className="profile-menu" ref={dropdownRef}>
      <button
        className="profile-avatar"
        onClick={() => setShowDropdown(!showDropdown)}
        title={user?.name || 'User'}
      >
        {getInitial()}
      </button>

      {showDropdown && (
        <div className="profile-dropdown">
          <div className="dropdown-header">
            <div className="user-info-dropdown">
              <div className="user-avatar-large">{getInitial()}</div>
              <div className="user-details">
                <p className="user-name">{user?.name}</p>
                <p className="user-email">{user?.email}</p>
              </div>
            </div>
          </div>

          <div className="dropdown-divider"></div>

          <button className="dropdown-item" onClick={handleProfileClick}>
            <span className="dropdown-icon">👤</span>
            Profile
          </button>

          <button className="dropdown-item" onClick={handleInstallClick}>
            <span className="dropdown-icon">📱</span>
            Add to Home Screen
          </button>

          <button className="dropdown-item" onClick={handleThemesClick}>
            <span className="dropdown-icon">🎨</span>
            Themes
          </button>

          <div className="dropdown-divider"></div>

          <button className="dropdown-item logout-item" onClick={handleLogout}>
            <span className="dropdown-icon">🚪</span>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;
