import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TextInput, TouchableOpacity, 
  Image, ImageBackground, Alert, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';
import { router } from 'expo-router'; // Importante para la navegación

interface UserData {
  correo: string;
  nombre: string;
  apellidoPa: string;
  rol: string;
}

interface LoginResponse {
  success: boolean;
  user?: UserData;
  message: string;
}

export default function LoginScreen() {
  const [correo, setCorreo] = useState<string>('');
  const [pass, setPass] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleLogin = async () => {
    const regexCorreo = /^[a-zA-Z0-9._%+-]+@cetis17\.edu\.mx$/;
    const correoTrimmed = correo.trim();

    if (correoTrimmed === "" || pass === "") {
      Alert.alert('Campos Vacíos', 'Debes ingresar tu correo y contraseña.');
      return;
    }

    if (!regexCorreo.test(correoTrimmed)) {
      Alert.alert('Correo inválido', 'Usa tu correo institucional @cetis17.edu.mx');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('http://192.168.1.65:8000/api/login-movil', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json' 
        },
        body: JSON.stringify({ correo: correoTrimmed, pass: pass })
      });

      const data: LoginResponse = await response.json();

      if (data.success) {
        // AQUÍ PASAMOS A LA PANTALLA PRINCIPAL (HomeScreen)
        // Usamos replace para que no pueda volver atrás al login
        router.replace({
            pathname: '/HomeScreen',
            params: { nombre: data.user?.nombre, rol: data.user?.rol }
        });
      } else {
        Alert.alert('Error de Acceso', data.message);
      }
    } catch (error) {
      Alert.alert('Error de conexión', 'Verifica tu IP y que Laravel esté corriendo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ImageBackground source={require('../../assets/images/proyect/cetisss.jpg')} style={styles.fondo}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
          <SafeAreaView style={styles.container}>
            <View style={styles.loginBox}>
              <View style={styles.logoContainer}>
                <Image source={require('../../assets/images/proyect/cetis.png')} style={styles.logo} />
              </View>
              <Text style={styles.titulo}>Asesorías CETIS 17</Text>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Correo institucional</Text>
                <TextInput
                  style={styles.input}
                  placeholder="ejemplo@cetis17.edu.mx"
                  value={correo}
                  onChangeText={setCorreo}
                  autoCapitalize="none"
                />
                <Text style={styles.label}>Contraseña</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ingresa tu contraseña"
                  value={pass}
                  onChangeText={setPass}
                  secureTextEntry
                />
              </View>
              <TouchableOpacity 
                style={[styles.button, isLoading && styles.buttonDisabled]} 
                onPress={handleLogin}
                disabled={isLoading}
              >
                <Text style={styles.buttonText}>{isLoading ? 'CARGANDO...' : 'ACCESO'}</Text>
              </TouchableOpacity>
              <Text style={styles.credit}>© CETIS 17 - 2026</Text>
            </View>
          </SafeAreaView>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fondo: { flex: 1, resizeMode: 'cover' },
  scrollContainer: { flexGrow: 1, justifyContent: 'center' },
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  loginBox: {
    backgroundColor: 'white', borderRadius: 20, paddingVertical: 40, paddingHorizontal: 30,
    width: '100%', maxWidth: 400, alignItems: 'center', elevation: 10,
  },
  logoContainer: { borderWidth: 3, borderColor: '#A71F21', borderRadius: 55, padding: 3, marginBottom: 15 },
  logo: { width: 90, height: 90, borderRadius: 45 },
  titulo: { color: '#A71F21', fontSize: 24, fontWeight: 'bold', marginBottom: 25 },
  inputGroup: { width: '100%' },
  label: { fontSize: 14, color: '#333', marginBottom: 5, marginTop: 15, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 12, fontSize: 15, width: '100%' },
  button: { backgroundColor: '#A71F21', width: '100%', padding: 15, borderRadius: 10, marginTop: 30, alignItems: 'center' },
  buttonDisabled: { backgroundColor: '#cca3a3' },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  credit: { fontSize: 11, color: '#999', marginTop: 30 }
});