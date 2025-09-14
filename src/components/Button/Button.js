import React from 'react';
import { motion } from 'framer-motion';
import styles from './Button.module.css';

const Button = ({ label, onClick, className, gridSpan }) => {
  const style = gridSpan ? { gridColumn: `span ${gridSpan}` } : {};

  return (
    <motion.button
      className={`${styles.button} ${className}`}
      onClick={onClick}
      style={style}
      whileHover={{ scale: 1.05, filter: 'brightness(1.1)' }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      {label}
    </motion.button>
  );
};

export default Button;
