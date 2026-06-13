import { useState } from 'react';
import { ThemeContext, themes } from './themeConfig';

function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState('light');

  const toggleTheme = () => {
    setThemeName((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const currentTheme = themes[themeName];

  return (
    <ThemeContext.Provider value={{ currentTheme, themeName, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export { ThemeProvider };
