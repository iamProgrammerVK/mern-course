import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

const themes = {
  default: {
    '--header-bg': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    '--card-bg': 'rgba(255, 255, 255, 0.95)',
    '--card-shadow': 'rgba(149, 157, 165, 0.2)',
    '--popup-bg': 'rgba(255, 255, 255, 0.98)',
    '--popup-border': 'rgba(255, 255, 255, 0.5)',
    '--text-primary': '#2d3748',
    '--text-secondary': '#4a5568',
    '--link-color': '#667eea',
    '--link-hover': '#5a67d8',
    '--bg-primary': '#f7fafc',
  },
  dark: {
    '--header-bg': 'linear-gradient(135deg, #2d3748 0%, #1a202c 100%)',
    '--card-bg': 'rgba(45, 55, 72, 0.95)',
    '--card-shadow': 'rgba(0, 0, 0, 0.3)',
    '--popup-bg': 'rgba(26, 32, 44, 0.98)',
    '--popup-border': 'rgba(74, 85, 104, 0.5)',
    '--text-primary': '#e2e8f0',
    '--text-secondary': '#cbd5e0',
    '--link-color': '#81e6d9',
    '--link-hover': '#4fd1c5',
    '--bg-primary': '#1a202c',
  },
  blue: {
    '--header-bg': 'linear-gradient(135deg, #3490dc 0%, #2779bd 100%)',
    '--card-bg': 'rgba(255, 255, 255, 0.95)',
    '--card-shadow': 'rgba(66, 153, 225, 0.2)',
    '--popup-bg': 'rgba(255, 255, 255, 0.98)',
    '--popup-border': 'rgba(102, 126, 234, 0.2)',
    '--text-primary': '#2d3748',
    '--text-secondary': '#4a5568',
    '--link-color': '#3490dc',
    '--link-hover': '#2779bd',
    '--bg-primary': '#ebf4ff',
  },
  green: {
    '--header-bg': 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
    '--card-bg': 'rgba(255, 255, 255, 0.95)',
    '--card-shadow': 'rgba(72, 187, 120, 0.2)',
    '--popup-bg': 'rgba(255, 255, 255, 0.98)',
    '--popup-border': 'rgba(72, 187, 120, 0.2)',
    '--text-primary': '#2d3748',
    '--text-secondary': '#4a5568',
    '--link-color': '#48bb78',
    '--link-hover': '#38a169',
    '--bg-primary': '#f0fff4',
  },
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('default');
  
  const value = {
    theme,
    setTheme,
    themes: Object.keys(themes),
  };
  
  return (
    <ThemeContext.Provider value={value}>
      <div style={themes[theme]}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}