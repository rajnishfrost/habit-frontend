import { useTheme } from '../context/ThemeContext';

function ThemeSelector({ onClose }) {
  const { currentTheme, themes, changeTheme } = useTheme();

  const themeList = ['black', 'white'];

  const handleThemeSelect = (themeName) => {
    changeTheme(themeName);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content theme-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }}>
              <circle cx="13.5" cy="6.5" r=".5"></circle>
              <circle cx="17.5" cy="10.5" r=".5"></circle>
              <circle cx="8.5" cy="7.5" r=".5"></circle>
              <circle cx="6.5" cy="12.5" r=".5"></circle>
              <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>
            </svg>
            Choose Theme
          </h2>
          <button className="modal-close-circle" onClick={onClose}>
            <span className="close-x">×</span>
          </button>
        </div>

        <div className="theme-modal-body">
          <div className="theme-grid">
            {themeList.map((themeName) => (
              <button
                key={themeName}
                className={`theme-card ${currentTheme === themeName ? 'active' : ''}`}
                onClick={() => handleThemeSelect(themeName)}
              >
                <div className="theme-preview" style={{
                  background: themes[themeName].colors.bgColor,
                  border: `2px solid ${themes[themeName].colors.primaryColor}`
                }}>
                  <div className="theme-preview-header" style={{
                    background: themes[themeName].colors.cardBg
                  }}></div>
                  <div className="theme-preview-content">
                    <div className="theme-preview-box" style={{
                      background: themes[themeName].colors.primaryColor
                    }}></div>
                    <div className="theme-preview-box" style={{
                      background: themes[themeName].colors.cardBg
                    }}></div>
                  </div>
                </div>
                <span className="theme-name">{themes[themeName].name}</span>
                {currentTheme === themeName && (
                  <span className="theme-check">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ThemeSelector;
