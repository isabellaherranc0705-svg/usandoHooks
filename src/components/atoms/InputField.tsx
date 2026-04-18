import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../themes/colors';
import { space } from '../../themes/space';

interface InputFieldProps {
  value: string;
  label: string;
  active: boolean;
  onPress: () => void;
}

export const InputField = ({ value, label, active, onPress }: InputFieldProps) => {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, active && styles.activeContainer]}
    >
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: space.sm,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  activeContainer: {
    borderColor: colors.primary,
    backgroundColor: colors.secondary,
  },
  label: {
    fontSize: 10,
    color: colors.textMuted,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  value: {
    fontSize: 24,
    color: colors.text,
    fontWeight: '600',
  },
});
