import { useContext } from 'react';
import { ThemeContext } from '../themeConfig';

function Theme() {
  const { currentTheme, themeName, toggleTheme } = useContext(ThemeContext);

  const containerStyle = {
    backgroundColor: currentTheme.background,
    color: currentTheme.foreground,
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    margin: '10px 0',
    textAlign: 'center'
  };

  const buttonStyle = {
    backgroundColor: currentTheme.background,
    color: currentTheme.foreground,
    border: `2px solid ${currentTheme.foreground}`,
    padding: '8px 16px',
    cursor: 'pointer',
    borderRadius: '4px'
  };

  return (
    <div style={containerStyle}>
      <p style={{ marginBottom: '10px' }}>Current Theme: {themeName}</p>
      <button onClick={toggleTheme} style={buttonStyle}>
        Toggle Theme
      </button>
    </div>
  );
}

export default Theme;
