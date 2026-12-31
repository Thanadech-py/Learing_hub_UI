import { createContext, useContext, useState, useEffect } from 'react';

const STORAGE_KEY = 'preferred_reading_theme';

const LIGHT_SUBJECT_ACCENTS = {
  physics: '#0284c7',
  mathematics: '#6d28d9',
  'engineering-math-2': '#4f46e5',
  'linear-algebra': '#047857',
  'com-prog': '#c2410c',
  'engineering-mechanics': '#a16207',
  'mechanics-of-materials': '#be185d',
};

const ThemeContext = createContext({
  theme: 'dark',
  isLight: false,
  setTheme: () => {},
  toggleTheme: () => {},
  getSubjectAccent: (_id, fallback) => fallback,
});

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = theme;
    }
  }, [theme]);

  const setTheme = (next) => {
    if (next === 'light' || next === 'dark') {
      setThemeState(next);
    }
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const isLight = theme === 'light';
  const getSubjectAccent = (subjectId, fallback) =>
    isLight && LIGHT_SUBJECT_ACCENTS[subjectId] ? LIGHT_SUBJECT_ACCENTS[subjectId] : fallback;

  return (
    <ThemeContext.Provider value={{ theme, isLight, setTheme, toggleTheme, getSubjectAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
