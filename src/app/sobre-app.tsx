import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const FONDOS_DINAMICOS = [
  {
    id: 'montana',
    label: 'Aventura',
    icon: 'compass-outline' as const,
    uri: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'playa',
    label: 'Playa',
    icon: 'sunny-outline' as const,
    uri: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'ciudad',
    label: 'Ciudad',
    icon: 'airplane-outline' as const,
    uri: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1000&q=80',
  },
];

const FUNCIONES = [
  {
    icon: 'calendar-outline' as const,
    titulo: 'Itinerario por días',
    detalle: 'Planifica cada actividad y mantén tu ruta ordenada.',
  },
  {
    icon: 'briefcase-outline' as const,
    titulo: 'Equipaje inteligente',
    detalle: 'Listas automáticas según destino nacional o internacional.',
  },
  {
    icon: 'wallet-outline' as const,
    titulo: 'Control de gastos',
    detalle: 'Registra consumos y visualiza tu presupuesto en tiempo real.',
  },
  {
    icon: 'ticket-outline' as const,
    titulo: 'Reservas a la mano',
    detalle: 'Guarda códigos de vuelos, hoteles y entradas en un solo lugar.',
  },
];

export default function SobreApp() {
  const [fondoActivo, setFondoActivo] = useState(FONDOS_DINAMICOS[0]);

  return (
    <ImageBackground
      source={{ uri: fondoActivo.uri }}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Capa oscura sutil para mantener contraste minimalista */}
      <View style={styles.overlay}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.mainWrapper}>
            {/* Barra superior */}
            <View style={styles.topBar}>
              <TouchableOpacity
                style={styles.backBtn}
                onPress={() => router.back()}
                activeOpacity={0.8}
              >
                <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
              </TouchableOpacity>

              <View style={styles.versionPill}>
                <Text style={styles.versionText}>Versión 1.0</Text>
              </View>
            </View>

            {/* Bloque Hero minimalista */}
            <View style={styles.heroSection}>
              <View style={styles.iconCircle}>
                <Ionicons name="compass" size={34} color="#FFFFFF" />
              </View>
              <Text style={styles.heroTitle}>Ruta Viajera</Text>
              <Text style={styles.heroSubtitle}>
                Tu compañero digital para organizar cada etapa de tus viajes sin complicaciones.
              </Text>

              {/* Selector dinámico de paisaje de fondo */}
              <View style={styles.sceneSwitcher}>
                {FONDOS_DINAMICOS.map((item) => {
                  const selected = item.id === fondoActivo.id;
                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={[styles.scenePill, selected && styles.scenePillActive]}
                      onPress={() => setFondoActivo(item)}
                      activeOpacity={0.8}
                    >
                      <Ionicons
                        name={item.icon}
                        size={14}
                        color={selected ? '#0F172A' : '#E2E8F0'}
                      />
                      <Text style={[styles.sceneText, selected && styles.sceneTextActive]}>
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Tarjeta minimalista de características */}
            <View style={styles.glassCard}>
              <Text style={styles.cardHeader}>¿Qué puedes hacer en la app?</Text>

              {FUNCIONES.map((item, index) => (
                <View
                  key={item.titulo}
                  style={[
                    styles.featureRow,
                    index === FUNCIONES.length - 1 && { borderBottomWidth: 0, paddingBottom: 0 },
                  ]}
                >
                  <View style={styles.featureIcon}>
                    <Ionicons name={item.icon} size={20} color="#2563EB" />
                  </View>
                  <View style={styles.featureTextBox}>
                    <Text style={styles.featureTitle}>{item.titulo}</Text>
                    <Text style={styles.featureDesc}>{item.detalle}</Text>
                  </View>
                </View>
              ))}
            </View>

            {/* Botón principal */}
            <TouchableOpacity
              style={styles.ctaButton}
              onPress={() => router.replace('/inicio')}
              activeOpacity={0.85}
            >
              <Text style={styles.ctaButtonText}>Explorar mis viajes</Text>
              <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.62)',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 34,
  },
  mainWrapper: {
    width: '100%',
    maxWidth: 460,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  versionPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  versionText: {
    color: '#F8FAFC',
    fontSize: 12,
    fontWeight: '600',
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: 'rgba(37, 99, 235, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  heroTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#E2E8F0',
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 8,
    paddingHorizontal: 10,
  },
  sceneSwitcher: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 18,
  },
  scenePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
  },
  scenePillActive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
  },
  sceneText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#E2E8F0',
  },
  sceneTextActive: {
    color: '#0F172A',
    fontWeight: '700',
  },
  glassCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 22,
    padding: 20,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 6,
  },
  cardHeader: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 14,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 12,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureTextBox: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  featureDesc: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 17,
  },
  ctaButton: {
    height: 52,
    backgroundColor: '#2563EB',
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  ctaButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});