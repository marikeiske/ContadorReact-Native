// App.js - Contador React Native
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

const App = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f0f4f7" />
      
      <View style={styles.content}>
        <Text style={styles.title}>Contador Simples</Text>
        
        <View style={styles.counterContainer}>
          <Text style={[
            styles.counterValue,
            count > 0 ? styles.positive : count < 0 ? styles.negative : styles.neutral
          ]}>
            {count}
          </Text>
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.decrementButton]} 
            onPress={decrement}
            activeOpacity={0.7}
          >
            <Text style={styles.buttonText}>-</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.resetButton]} 
            onPress={reset}
            activeOpacity={0.7}
          >
            <Text style={[styles.buttonText, styles.resetText]}>0</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.incrementButton]} 
            onPress={increment}
            activeOpacity={0.7}
          >
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.description}>
          Toque nos botões para alterar o valor
        </Text>

        <View style={styles.statusContainer}>
          {count === 0 && <Text style={styles.status}>✨ Valor inicial</Text>}
          {count > 0 && (
            <Text style={[styles.status, styles.positiveStatus]}>
              🔥 {count} incremento{count > 1 ? 's' : ''}
            </Text>
          )}
          {count < 0 && (
            <Text style={[styles.status, styles.negativeStatus]}>
              ❄️ {Math.abs(count)} decremento{Math.abs(count) > 1 ? 's' : ''}
            </Text>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f7',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 50,
    textAlign: 'center',
    letterSpacing: 1,
  },
  counterContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 25,
    paddingVertical: 50,
    paddingHorizontal: 40,
    marginBottom: 50,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 15,
    minWidth: 200,
    alignItems: 'center',
  },
  counterValue: {
    fontSize: 80,
    fontWeight: '200',
    textAlign: 'center',
  },
  positive: {
    color: '#27ae60',
  },
  negative: {
    color: '#e74c3c',
  },
  neutral: {
    color: '#34495e',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  button: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  incrementButton: {
    backgroundColor: '#27ae60',
  },
  decrementButton: {
    backgroundColor: '#e74c3c',
  },
  resetButton: {
    backgroundColor: '#95a5a6',
  },
  buttonText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  resetText: {
    fontSize: 24,
  },
  description: {
    fontSize: 18,
    color: '#7f8c8d',
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 20,
  },
  statusContainer: {
    marginTop: 20,
  },
  status: {
    fontSize: 16,
    textAlign: 'center',
    color: '#95a5a6',
  },
  positiveStatus: {
    color: '#27ae60',
  },
  negativeStatus: {
    color: '#e74c3c',
  },
});

export default App;