import React from 'react';
import styles from './Screen.module.css';
import { motion, AnimatePresence } from 'framer-motion';

const formatOperand = (operand) => {
  if (operand == null) return;
  const [integer, decimal] = operand.toString().split('.');
  const formattedInteger = new Intl.NumberFormat('pt-BR', {
    maximumFractionDigits: 0,
  }).format(integer);
  
  if (decimal != null) {
    return `${formattedInteger},${decimal}`;
  }
  return formattedInteger;
};


const Screen = ({ previousOperand, operation, currentOperand }) => {
  return (
    <div className={styles.screen}>
      <div className={styles.previousOperand}>
        {formatOperand(previousOperand)} {operation}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentOperand}
          className={styles.currentOperand}
          id="display"
          initial={{ opacity: 0.8, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0.8, y: 10 }}
          transition={{ duration: 0.05 }}
        >
          {formatOperand(currentOperand) || '0'}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Screen;
