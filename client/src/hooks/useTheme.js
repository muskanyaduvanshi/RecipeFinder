import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

// Provides access to the current theme and toggle function
const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default useTheme;
