import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

function ThemeSelector({ onClose }) {
  const { currentTheme, customColors, themes, changeTheme, updateCustomColors } = useTheme();
  const [showCustom, setShowCustom] = useState(false);
  const [tempColors, setTempColors] = useState(
    customColors || themes.custom.colors
  );

  const themeList = ['black', 'white', 'dark', 'light', 'red', 'green', 'blue', 'purple'];

  const handleThemeSelect = (themeName) => {
    if (themeName === 'custom') {
      setShowCustom(true);
    } else {
      changeTheme(themeName);
      setShowCustom(false);
    }
  };

  const handleColorChange = (colorKey, value) => {
    setTempColors({
      ...tempColors,
      [colorKey]: value
    });
  };

  const applyCustomTheme = () => {
    updateCustomColors(tempColors);
    changeTheme('custom');
    setShowCustom(false);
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
          {!showCustom ? (
            <>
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

                <button
                  className={`theme-card ${currentTheme === 'custom' ? 'active' : ''}`}
                  onClick={() => handleThemeSelect('custom')}
                >
                  <div className="theme-preview custom-preview">
                    <span className="custom-icon">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="13.5" cy="6.5" r=".5"></circle>
                        <circle cx="17.5" cy="10.5" r=".5"></circle>
                        <circle cx="8.5" cy="7.5" r=".5"></circle>
                        <circle cx="6.5" cy="12.5" r=".5"></circle>
                        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>
                      </svg>
                    </span>
                  </div>
                  <span className="theme-name">Custom</span>
                  {currentTheme === 'custom' && (
                    <span className="theme-check">✓</span>
                  )}
                </button>
              </div>
            </>
          ) : (
            <div className="custom-theme-editor">
              <button className="back-btn" onClick={() => setShowCustom(false)}>
                ← Back to Themes
              </button>

              <h3>Customize Colors</h3>

              <div className="color-picker-grid">
                <div className="color-picker-item">
                  <label>Primary Color</label>
                  <input
                    type="color"
                    value={tempColors.primaryColor}
                    onChange={(e) => handleColorChange('primaryColor', e.target.value)}
                  />
                  <span>{tempColors.primaryColor}</span>
                </div>

                <div className="color-picker-item">
                  <label>Primary Dark</label>
                  <input
                    type="color"
                    value={tempColors.primaryDark}
                    onChange={(e) => handleColorChange('primaryDark', e.target.value)}
                  />
                  <span>{tempColors.primaryDark}</span>
                </div>

                <div className="color-picker-item">
                  <label>Background</label>
                  <input
                    type="color"
                    value={tempColors.bgColor}
                    onChange={(e) => handleColorChange('bgColor', e.target.value)}
                  />
                  <span>{tempColors.bgColor}</span>
                </div>

                <div className="color-picker-item">
                  <label>Card Background</label>
                  <input
                    type="color"
                    value={tempColors.cardBg}
                    onChange={(e) => handleColorChange('cardBg', e.target.value)}
                  />
                  <span>{tempColors.cardBg}</span>
                </div>

                <div className="color-picker-item">
                  <label>Text Primary</label>
                  <input
                    type="color"
                    value={tempColors.textPrimary}
                    onChange={(e) => handleColorChange('textPrimary', e.target.value)}
                  />
                  <span>{tempColors.textPrimary}</span>
                </div>

                <div className="color-picker-item">
                  <label>Text Secondary</label>
                  <input
                    type="color"
                    value={tempColors.textSecondary}
                    onChange={(e) => handleColorChange('textSecondary', e.target.value)}
                  />
                  <span>{tempColors.textSecondary}</span>
                </div>

                <div className="color-picker-item">
                  <label>Border Color</label>
                  <input
                    type="color"
                    value={tempColors.borderColor}
                    onChange={(e) => handleColorChange('borderColor', e.target.value)}
                  />
                  <span>{tempColors.borderColor}</span>
                </div>

                <div className="color-picker-item">
                  <label>Danger Color</label>
                  <input
                    type="color"
                    value={tempColors.dangerColor}
                    onChange={(e) => handleColorChange('dangerColor', e.target.value)}
                  />
                  <span>{tempColors.dangerColor}</span>
                </div>
              </div>

              <button className="apply-custom-btn" onClick={applyCustomTheme}>
                Apply Custom Theme
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ThemeSelector;
