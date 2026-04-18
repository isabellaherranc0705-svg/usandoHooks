import React, { useEffect } from 'react';
import { StyleSheet, View, Alert } from 'react-native';
import { useCalculatorCore, operators } from '../hooks/useCalculatorCore';
import { colors } from '../themes/colors';
import { space } from '../themes/space';
import { CalculatorPanel } from '../components/organisms';
import { Display, InputField } from '../components/atoms';

const CalculateScreen = () => {
  const calculator = useCalculatorCore();

  // Ejemplo de useEffect para reaccionar a errores específicos
  useEffect(() => {
    if (calculator.error && calculator.error.includes('dividir')) {
      console.log('Aviso: Intento de división por cero');
    }
  }, [calculator.error]);

  return (
    <View style={styles.container}>
      {/* Pantalla de Resultados Superior (Estilo iPhone) */}
      <View style={styles.displayArea}>
        <View style={styles.inputRow}>
          <InputField
            label="Valor A"
            value={calculator.valueA}
            active={calculator.activeInput === 'A'}
            onPress={() => calculator.setActiveInput('A')}
          />
          <View style={{ width: space.md }} />
          <InputField
            label="Valor B"
            value={calculator.valueB}
            active={calculator.activeInput === 'B'}
            onPress={() => calculator.setActiveInput('B')}
          />
        </View>

        <View style={styles.mainDisplay}>
          <Display label="Resultado" value={calculator.result} />
          {calculator.error ? (
            <Display label="Error" value={calculator.error} />
          ) : null}
        </View>
      </View>

      {/* Panel de Botones inferior */}
      <View style={styles.keyboardArea}>
        <CalculatorPanel
          valueA={calculator.valueA}
          valueB={calculator.valueB}
          operator={calculator.operator}
          onChangeA={calculator.setValueA}
          onChangeB={calculator.setValueB}
          onSelectOperator={calculator.setOperator}
          onClear={calculator.clear}
          operators={operators}
          handleNumberPress={calculator.handleNumberPress}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  displayArea: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: space.lg,
    paddingBottom: space.md,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: space.md,
  },
  mainDisplay: {
    borderTopWidth: 1,
    borderTopColor: colors.surface,
    paddingTop: space.md,
    alignItems: 'flex-end',
  },
  keyboardArea: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingBottom: space.xl,
    paddingTop: space.md,
  },
});

export default CalculateScreen;
