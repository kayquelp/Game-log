import React, { createContext, useContext, useState } from 'react';
import { Appearance } from 'react-native';

type ThemeColors = {
  background: string;
  text: string;
  card: string;
  border: string;
  primary: string;
  status: {
    playing: string;
    paused: string;
    completed: string;
    dropped: string;
  };
};

type ThemeType = {
  isDark: boolean;
  colors: ThemeColors;
  toggleTheme: () => void;
};

const lightColors: ThemeColors = {
  background: '#f5f5f5',
  text: '#333',
  card: 'white',
  border: '#e0e0e0',
  primary: '#4CAF50',
  status: {
    playing: '#4CAF50',
    paused: '#FFC107',
    completed: '#2196F3',
    dropped: '#F44336'
  }
};

const darkColors: ThemeColors = {
  background: '#121212',
  text: '#f5f5f5',
  card: '#1e1e1e',
  border: '#333',
  primary: '#2E7D32',
  status: {
    playing: '#388E3C',
    paused: '#FFA000',
    completed: '#1565C0',
    dropped: '#D32F2F'
  }
};

const ThemeContext = createContext<ThemeType>({
  isDark: false,
  colors: lightColors,
  toggleTheme: () => {}
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [isDark, setIsDark] = useState(Appearance.getColorScheme() === 'dark');

  const toggleTheme = () => setIsDark(!isDark);

  const theme = {
    isDark,
    colors: isDark ? darkColors : lightColors,
    toggleTheme
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);