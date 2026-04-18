import { useEffect, useState } from 'react';

export type Operator = '+' | '-' | '*' | '/';

export const operators: Operator[] = ['+', '-', '*', '/'];

export const useCalculatorCore = () => {
  const [valueA, setValueA] = useState('0');
  const [valueB, setValueB] = useState('0');
  const [operator, setOperator] = useState<Operator>('+');
  const [result, setResult] = useState('0');
  const [error, setError] = useState('');

  useEffect(() => {
    const calculate = () => {
      const first = Number(valueA.replace(',', '.'));
      const second = Number(valueB.replace(',', '.'));

      if (Number.isNaN(first) || Number.isNaN(second)) {
        setError('Ingresa valores válidos');
        setResult('0');
        return;
      }

      if (operator === '/' && second === 0) {
        setError('No se puede dividir por 0');
        setResult('∞');
        return;
      }

      setError('');

      const computed =
        operator === '+'
          ? first + second
          : operator === '-'
          ? first - second
          : operator === '*'
          ? first * second
          : first / second;

      setResult(String(Number.isFinite(computed) ? computed : 0));
    };

    calculate();
  }, [valueA, valueB, operator]);

  const clear = () => {
    setValueA('0');
    setValueB('0');
    setOperator('+');
    setResult('0');
    setError('');
  };

  const [activeInput, setActiveInput] = useState<'A' | 'B'>('A');

  const handleNumberPress = (num: string) => {
    if (activeInput === 'A') {
      setValueA(prev => (prev === '0' ? num : prev + num));
    } else {
      setValueB(prev => (prev === '0' ? num : prev + num));
    }
  };

  return {
    valueA,
    valueB,
    operator,
    result,
    error,
    activeInput,
    setActiveInput,
    handleNumberPress,
    setValueA,
    setValueB,
    setOperator,
    clear,
  };
};
