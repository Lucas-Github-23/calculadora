import React from 'react';
import { useTheme } from '../../hooks/useTheme';
import styles from './ThemeToggle.module.css';
import { FaSun, FaMoon } from 'react-icons/fa';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.toggleContainer}>
      <span className={styles.label}>TEMA</span>
      <button onClick={toggleTheme} className={styles.toggleButton} aria-label="Trocar tema">
        {theme === 'light' ? <FaMoon size={20} /> : <FaSun size={20} />}
      </button>
    </div>
  );
};

export default ThemeToggle;
