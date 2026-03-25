import React from 'react';
import { 
  StyleSheet, View, Text, ScrollView, TouchableOpacity, 
  SafeAreaView, StatusBar, Dimensions 
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons, FontAwesome6 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient'; // Instalación: npx expo install expo-linear-gradient

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { nombre, rol } = useLocalSearchParams();

  const menuItems = [
    {
      title: 'Agenda',
      description: 'Revisa tus próximas asesorías y organiza tu tiempo.',
      icon: 'calendar-days',
      route: '/agenda',
    },
    {
      title: 'Cursos',
      description: 'Explora el material didáctico y asesorías disponibles.',
      icon: 'book-bookmark',
      route: '/buscarcurso',
    },
    {
      title: 'Biblioteca Digital',
      description: 'Libros, guías y documentos relevantes en formato digital.',
      icon: 'box-archive',
      route: '/biblioteca',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* HERO SECTION (Equivalente al Header de Blade) */}
        <LinearGradient
          colors={['#8C001A', '#A61E34']}
          style={styles.hero}
        >
          <View style={styles.navSimulated}>
            <Ionicons name="person-circle" size={32} color="white" />
            <Text style={styles.navText}>Hola, {nombre || 'Usuario'}</Text>
          </View>

          <Text style={styles.welcomeText}>¡Bienvenido de nuevo!</Text>
          <Text style={styles.nameText}>{nombre}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{rol?.toString().toUpperCase()}</Text>
          </View>

          <View style={styles.heroButtons}>
            <TouchableOpacity style={styles.btnPrimary} onPress={() => router.push('/')}>
              <Text style={styles.btnPrimaryText}>Solicitar Asesoría</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* FUNCIONALIDADES (Sección de Cards) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tu Camino al Éxito Educativo</Text>
          
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.card}
              onPress={() => router.push(item.route as any)}
            >
              <View style={styles.iconContainer}>
                <FontAwesome6 name={item.icon} size={30} color="#8C001A" />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDescription}>{item.description}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 CETIS 17 | DGETI</Text>
          <TouchableOpacity onPress={() => router.replace('/LoginScreen')} style={styles.logoutBtn}>
            <Text style={styles.logoutText}>Cerrar Sesión</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  hero: {
    padding: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
    paddingTop: 50,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  navSimulated: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  navText: { color: 'white', fontWeight: 'bold', marginLeft: 8, fontSize: 16 },
  welcomeText: { color: 'rgba(255,255,255,0.8)', fontSize: 18, fontWeight: '500' },
  nameText: { color: 'white', fontSize: 32, fontWeight: '800', marginVertical: 5 },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 5,
  },
  badgeText: { color: 'white', fontSize: 12, fontWeight: 'bold' },
  heroButtons: { marginTop: 25, width: '100%' },
  btnPrimary: {
    backgroundColor: 'white',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  btnPrimaryText: { color: '#8C001A', fontWeight: 'bold', fontSize: 16 },
  
  section: { padding: 20 },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 5,
    borderLeftColor: '#8C001A',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconContainer: {
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: { flex: 1, marginLeft: 10 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#8C001A' },
  cardDescription: { fontSize: 14, color: '#666', marginTop: 4 },
  
  footer: { padding: 40, alignItems: 'center' },
  footerText: { color: '#999', fontSize: 12 },
  logoutBtn: { marginTop: 20 },
  logoutText: { color: '#8C001A', fontWeight: 'bold' }
});