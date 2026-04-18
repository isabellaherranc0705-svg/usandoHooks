import React from 'react';
import { StyleSheet, View } from 'react-native';
import { CalcButton } from '../atoms/CalcButton';
import { space } from '../../themes/space';
import { Operator } from '../../hooks/useCalculatorCore';

interface ButtonRowProps {
  items: Operator[];
  activeItem?: Operator;
  onSelect: (value: Operator) => void;
}

export const ButtonRow = ({ items, activeItem, onSelect }: ButtonRowProps) => {
  return (
    <View style={styles.row}>
      {items.map(item => (
        <CalcButton
          key={item}
          label={item}
          active={item === activeItem}
          onPress={() => onSelect(item)}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginBottom: space.sm,
  },
});
