import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CalcButton } from '../atoms';
import { ButtonRow } from '../molecules';
import { colors } from '../../themes/colors';
import { space } from '../../themes/space';

import { Operator } from '../../hooks/useCalculatorCore';

interface CalculatorPanelProps {
  valueA: string;
  valueB: string;
  operator: Operator;
  onChangeA: (value: string) => void;
  onChangeB: (value: string) => void;
  onSelectOperator: (value: Operator) => void;
  onClear: () => void;
  operators: Operator[];
  handleNumberPress: (num: string) => void;
}

export const CalculatorPanel = ({
  operator,
  onSelectOperator,
  onClear,
  operators,
  handleNumberPress,
}: CalculatorPanelProps) => {
  const numbers = [
    ['7', '8', '9'],
    ['4', '5', '6'],
    ['1', '2', '3'],
    ['.', '0', 'C'],
  ];

  return (
    <View style={styles.panel}>
      {/* Botones de Números */}
      <View style={styles.grid}>
        <View style={styles.numbersGrid}>
          {numbers.map((row, i) => (
            <View key={i} style={styles.row}>
              {row.map(num => (
                <CalcButton
                  key={num}
                  label={num}
                  onPress={() => (num === 'C' ? onClear() : handleNumberPress(num))}
                />
              ))}
            </View>
          ))}
        </View>

        {/* Botones de Operadores a la Derecha (Estilo iPhone) */}
        <View style={styles.operatorsGrid}>
          {operators.map(op => (
            <CalcButton
              key={op}
              label={op}
              active={operator === op}
              onPress={() => onSelectOperator(op)}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    paddingHorizontal: space.md,
  },
  grid: {
    flexDirection: 'row',
  },
  numbersGrid: {
    flex: 3,
  },
  operatorsGrid: {
    flex: 1,
    paddingLeft: space.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});
