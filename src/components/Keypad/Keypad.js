import React from 'react';
import Button from '../Button/Button';
import styles from './Keypad.module.css';
import buttonStyles from '../Button/Button.module.css';
import { ACTIONS } from '../../logic/calculator';

const Keypad = ({ dispatch }) => {
  return (
    <div className={styles.keypad}>
      <Button label="7" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: '7' } })} className={buttonStyles.number} />
      <Button label="8" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: '8' } })} className={buttonStyles.number} />
      <Button label="9" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: '9' } })} className={buttonStyles.number} />
      <Button label="DEL" onClick={() => dispatch({ type: ACTIONS.DELETE_DIGIT })} className={buttonStyles.action} />

      <Button label="4" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: '4' } })} className={buttonStyles.number} />
      <Button label="5" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: '5' } })} className={buttonStyles.number} />
      <Button label="6" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: '6' } })} className={buttonStyles.number} />
      <Button label="+" onClick={() => dispatch({ type: ACTIONS.CHOOSE_OPERATION, payload: { operation: '+' } })} className={buttonStyles.operator} />

      <Button label="1" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: '1' } })} className={buttonStyles.number} />
      <Button label="2" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: '2' } })} className={buttonStyles.number} />
      <Button label="3" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: '3' } })} className={buttonStyles.number} />
      <Button label="-" onClick={() => dispatch({ type: ACTIONS.CHOOSE_OPERATION, payload: { operation: '-' } })} className={buttonStyles.operator} />

      <Button label="." onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: '.' } })} className={buttonStyles.number} />
      <Button label="0" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: '0' } })} className={buttonStyles.number} />
      <Button label="÷" onClick={() => dispatch({ type: ACTIONS.CHOOSE_OPERATION, payload: { operation: '÷' } })} className={buttonStyles.operator} />
      <Button label="x" onClick={() => dispatch({ type: ACTIONS.CHOOSE_OPERATION, payload: { operation: 'x' } })} className={buttonStyles.operator} />

      <Button label="AC" onClick={() => dispatch({ type: ACTIONS.CLEAR })} className={buttonStyles.action} gridSpan={2} />
      <Button label="=" onClick={() => dispatch({ type: ACTIONS.EVALUATE })} className={buttonStyles.equal} gridSpan={2} />
    </div>
  );
};

export default Keypad;
