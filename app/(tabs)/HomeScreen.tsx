import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

export default function HomeScreen() {
  // Recibimos los parámetros que enviamos desde el login
  const { nombre, rol } = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.welcome}>¡Bienvenido de nuevo!</Text>
        <Text style={styles.name}>{nombre || 'Usuario'}</Text>
        <View style={styles.badge}>
            <Text style={styles.badgeText}>{rol || 'Estudiante'}</Text>
        </View>

        <TouchableOpacity 
          style={styles.button} 
          onPress={() => router.replace('/LoginScreen')}
        >
          <Text style={styles.buttonText}>CERRAR SESIÓN</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  welcome: { fontSize: 18, color: '#666' },
  name: { fontSize: 32, fontWeight: 'bold', color: '#A71F21', marginVertical: 10 },
  badge: { backgroundColor: '#eee', paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20 },
  badgeText: { color: '#666', fontWeight: 'bold', textTransform: 'uppercase' },
  button: {
    marginTop: 50,
    backgroundColor: '#A71F21',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center'
  },
  buttonText: { color: 'white', fontWeight: 'bold' }
});