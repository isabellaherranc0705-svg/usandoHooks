import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../themes/colors';
import { space } from '../../themes/space';

interface DisplayProps {
  label: string;
  value: string;
}

export const Display = ({ label, value }: DisplayProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: space.sm,
    alignItems: 'flex-end',
  },
  label: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  value: {
    color: colors.text,
    fontSize: 48,
    fontWeight: '300',
    fontFamily: 'System',
  },
});
