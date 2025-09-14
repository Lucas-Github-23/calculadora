import React, { useReducer } from 'react';
import styles from './HomePage.module.css';
import { reducer } from '../../logic/calculator';
import Screen from '../../components/Screen/Screen';
import Keypad from '../../components/Keypad/Keypad';
import ThemeToggle from '../../components/ThemeToggle/ThemeToggle';
import { motion } from 'framer-motion';

const initialState = {
  currentOperand: '0',
  previousOperand: null,
  operation: null,
  overwrite: true,
};

const HomePage = () => {
  const [{ currentOperand, previousOperand, operation }, dispatch] = useReducer(reducer, initialState);

  return (
    <motion.div 
      className={styles.calculator}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <header className={styles.header}>
        <h1>Calculadora</h1>
        <ThemeToggle />
      </header>
      <main>
        <Screen 
          previousOperand={previousOperand}
          operation={operation}
          currentOperand={currentOperand}
        />
        <Keypad dispatch={dispatch} />
      </main>
    </motion.div>
  );
};

export default HomePage;
