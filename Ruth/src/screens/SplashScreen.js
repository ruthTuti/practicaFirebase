import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';

// Mantener la pantalla de splash visible mientras se carga la app
SplashScreen.preventAutoHideAsync();

const SplashScreenComponent = ({ onFinish }) => {
  useEffect(() => {
    const prepare = async () => {
      try {
        // Simular tiempo de carga
        await new Promise(resolve => setTimeout(resolve, 2000));
      } catch (e) {
        console.warn(e);
      } finally {
        // Ocultar la pantalla de splash
        await SplashScreen.hideAsync();
        onFinish();
      }
    };

    prepare();
  }, [onFinish]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi App</Text>
      <Text style={styles.subtitle}>Practica Evaluada</Text>
      <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFD6E8', // rosa pastel de fondo
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF3E81', // rosa fuerte para resaltar
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#B23A65', // rosa oscuro para contraste
    marginBottom: 35,
    opacity: 0.9,
    textAlign: 'center',
  },
  loader: {
    marginTop: 20,
  },
  card: {
    backgroundColor: '#FFF0F6', // fondo rosita claro
    padding: 20,
    borderRadius: 20,
    shadowColor: '#FF99C8',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
    marginVertical: 10,
    width: '90%',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#FF5DA2',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    marginTop: 20,
    shadowColor: '#FF99C8',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default SplashScreenComponent;
