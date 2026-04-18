import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../../themes/colors';
import { space } from '../../themes/space';

interface CalcButtonProps {
  label: string;
  onPress: () => void;
  active?: boolean;
}

export const CalcButton = ({ label, onPress, active = false }: CalcButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        active && styles.active,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    flex: 1,
    marginHorizontal: 8,
    marginVertical: 12,
    aspectRatio: 1, // Make buttons circular/square
    borderRadius: 50, // Perfect circle
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  active: {
    backgroundColor: colors.primary,
    transform: [{ scale: 1.1 }],
  },
  pressed: {
    opacity: 0.7,
    backgroundColor: colors.primaryDark,
  },
  label: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '400',
  },
});
