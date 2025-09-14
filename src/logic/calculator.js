export const ACTIONS = {
  ADD_DIGIT: 'add-digit',
  CHOOSE_OPERATION: 'choose-operation',
  CLEAR: 'clear',
  DELETE_DIGIT: 'delete-digit',
  EVALUATE: 'evaluate',
};

// A função de avaliação agora é mais segura e centraliza a checagem de erros.
function evaluate({ currentOperand, previousOperand, operation }) {
  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);

  // Guarda de proteção: se qualquer um dos operandos não for um número válido, interrompe.
  if (isNaN(prev) || isNaN(current)) return '';

  let computation = '';
  switch (operation) {
    case '+':
      computation = prev + current;
      break;
    case '-':
      computation = prev - current;
      break;
    case 'x':
      computation = prev * current;
      break;
    case '÷':
      // Se a divisão por zero ocorrer, retorna "Erro" imediatamente.
      if (current === 0) return 'Erro';
      computation = prev / current;
      break;
    default:
      return current;
  }
  
  // Se o resultado for um número infinito ou inválido, retorna "Erro".
  if (!isFinite(computation)) return 'Erro';

  return computation.toString();
}

const initialState = {
  currentOperand: '0',
  previousOperand: null,
  operation: null,
  overwrite: true,
};

export function reducer(state, { type, payload }) {
  // Verificação de erro: se o estado atual é "Erro", apenas a ação CLEAR é permitida.
  if (state.currentOperand === 'Erro' && type !== ACTIONS.CLEAR) {
    return state;
  }
    
  switch (type) {
    case ACTIONS.ADD_DIGIT:
      if (state.overwrite) {
        return {
          ...state,
          currentOperand: payload.digit,
          overwrite: false,
        };
      }
      if (payload.digit === '0' && state.currentOperand === '0') return state;
      if (payload.digit === '.' && state.currentOperand.includes('.')) return state;
      
      return {
        ...state,
        currentOperand: `${state.currentOperand || ''}${payload.digit}`,
      };

    case ACTIONS.CHOOSE_OPERATION:
      if (state.currentOperand == null && state.previousOperand == null) {
        return state;
      }
      
      // Se o usuário trocar de operação sem digitar um novo número, apenas atualiza o operador.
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
      // A ação CLEAR sempre retorna ao estado inicial limpo.
      return { ...initialState };

    default:
      return state;
  }
}
