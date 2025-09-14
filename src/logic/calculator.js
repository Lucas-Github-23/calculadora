export const ACTIONS = { ADD_DIGIT: 'add-digit', CHOOSE_OPERATION: 'choose-operation', CLEAR: 'clear', DELETE_DIGIT: 'delete-digit', EVALUATE: 'evaluate', };
function evaluate({ currentOperand, previousOperand, operation }) { const prev = parseFloat(previousOperand); const current = parseFloat(currentOperand); if (isNaN(prev) || isNaN(current)) return '';
let computation = ''; switch (operation) { case '+': computation = prev + current; break; case '-': computation = prev - current; break; case 'x': computation = prev * current; break; case '÷': if (current === 0) return 'Erro'; computation = prev / current; break; default: return current; } return computation.toString(); }
export function reducer(state, { type, payload }) { switch (type) { case ACTIONS.ADD_DIGIT: if (state.overwrite) { return { ...state, currentOperand: payload.digit, overwrite: false, }; } if (payload.digit === '0' && state.currentOperand === '0') return state; if (payload.digit === '.' && state.currentOperand.includes('.')) return state;
  return {
    ...state,
    currentOperand: `${state.currentOperand || ''}${payload.digit}`,
  };

case ACTIONS.CHOOSE_OPERATION:
  if (state.currentOperand == null && state.previousOperand == null) {
    return state;
  }

  if (state.currentOperand == null) {
    return {
      ...state,
      operation: payload.operation,
    };
  }

  if (state.previousOperand == null) {
    return {
      ...state,
      operation: payload.operation,
      previousOperand: state.currentOperand,
      currentOperand: null,
    };
  }

  const result = evaluate(state);
  return {
    ...state,
    previousOperand: result,
    operation: payload.operation,
    currentOperand: null,
    overwrite: true,
  };

case ACTIONS.EVALUATE:
  if (
    state.operation == null ||
    state.currentOperand == null ||
    state.previousOperand == null
  ) {
    return state;
  }
  
  const evaluationResult = evaluate(state);
  return {
    ...state,
    overwrite: true,
    previousOperand: null,
    operation: null,
    currentOperand: evaluationResult,
  };

case ACTIONS.DELETE_DIGIT:
  if (state.overwrite) {
    return {
      ...state,
      currentOperand: '0',
      overwrite: false,
    };
  }
  if (state.currentOperand == null || state.currentOperand.length === 1) {
    return { ...state, currentOperand: '0', overwrite: true };
  }

  return {
    ...state,
    currentOperand: state.currentOperand.slice(0, -1),
  };

case ACTIONS.CLEAR:
  return {
    currentOperand: '0',
    previousOperand: null,
    operation: null,
    overwrite: true,
  };

default:
  return state;


} }
