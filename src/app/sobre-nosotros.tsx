import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const REDES_SOCIALES = [
  {
    id: 'instagram',
    nombre: 'Instagram',
    usuario: '@rutaviajera.pe',
    icon: 'logo-instagram' as const,
    color: '#E1306C',
    bg: '#FCE7F3',
    url: 'https://www.instagram.com',
  },
  {
    id: 'facebook',
    nombre: 'Facebook',
    usuario: 'Ruta Viajera Oficial',
    icon: 'logo-facebook' as const,
    color: '#1877F2',
    bg: '#DBEAFE',
    url: 'https://www.facebook.com',
  },
  {
    id: 'tiktok',
    nombre: 'TikTok',
    usuario: '@rutaviajera',
    icon: 'logo-tiktok' as const,
    color: '#0F172A',
    bg: '#E2E8F0',
    url: 'https://www.tiktok.com',
  },
  {
    id: 'youtube',
    nombre: 'YouTube',
    usuario: 'Ruta Viajera TV',
    icon: 'logo-youtube' as const,
    color: '#DC2626',
    bg: '#FEE2E2',
    url: 'https://www.youtube.com',
  },
];

export default function SobreNosotros() {
  const abrirEnlace = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      alert('No se pudo abrir el enlace en este dispositivo.');
    }
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.mainWrapper}>
          {/* Cabecera */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.iconBackBtn}
              onPress={() => router.back()}
              activeOpacity={0.7}
            >
              <Ionicons name="arrow-back" size={22} color="#0F172A" />
            </TouchableOpacity>

            <View style={styles.headerInfo}>
              <Text style={styles.title}>Sobre Nosotros</Text>
              <Text style={styles.subtitle}>Conoce nuestra agencia y canales de ayuda</Text>
            </View>
          </View>

          {/* Tarjeta de identidad de la empresa */}
          <View style={styles.companyCard}>
            <View style={styles.brandRow}>
              <View style={styles.logoBadge}>
                <Ionicons name="earth" size={28} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.companyName}>RUTA VIAJERA</Text>
                <Text style={styles.companyTag}>Agencia de Viajes y Turismo</Text>
              </View>
            </View>

            <Text style={styles.companyDesc}>
              Conectamos a viajeros con experiencias inolvidables dentro y fuera del país. Diseñamos
              herramientas simples y asesoría personalizada para que disfrutes cada destino con
              total tranquilidad.
            </Text>

            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>+50</Text>
                <Text style={styles.statLabel}>Destinos</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>24/7</Text>
                <Text style={styles.statLabel}>Asistencia</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>100%</Text>
                <Text style={styles.statLabel}>Digital</Text>
              </View>
            </View>
          </View>

          {/* Sección: Redes Sociales */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Síguenos en nuestras redes</Text>
            <Text style={styles.sectionHint}>Ofertas, guías y destinos recomendados</Text>
          </View>

          <View style={styles.socialGrid}>
            {REDES_SOCIALES.map((red) => (
              <TouchableOpacity
                key={red.id}
                style={styles.socialCard}
                onPress={() => abrirEnlace(red.url)}
                activeOpacity={0.8}
              >
                <View style={[styles.socialIconBox, { backgroundColor: red.bg }]}>
                  <Ionicons name={red.icon} size={22} color={red.color} />
                </View>
                <Text style={styles.socialName}>{red.nombre}</Text>
                <Text style={styles.socialUser} numberOfLines={1}>
                  {red.usuario}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Sección: Soporte y Contacto */}
          <View style={[styles.sectionHeader, { marginTop: 22 }]}>
            <Text style={styles.sectionTitle}>Soporte al viajero</Text>
            <Text style={styles.sectionHint}>¿Necesitas ayuda con tu cuenta o tu viaje?</Text>
          </View>

          <View style={styles.supportCard}>
            {/* WhatsApp */}
            <TouchableOpacity
              style={styles.supportRow}
              onPress={() =>
                abrirEnlace('https://wa.me/51999999999?text=Hola%20Ruta%20Viajera,%20necesito%20ayuda')
              }
              activeOpacity={0.75}
            >
              <View style={[styles.supportIconBox, { backgroundColor: '#DCFCE7' }]}>
                <Ionicons name="logo-whatsapp" size={22} color="#16A34A" />
              </View>
              <View style={styles.supportInfo}>
                <Text style={styles.supportTitle}>Chat por WhatsApp</Text>
                <Text style={styles.supportDetail}>Respuesta rápida • Lun a Dom</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
            </TouchableOpacity>

            <View style={styles.rowDivider} />

            {/* Correo electrónico */}
            <TouchableOpacity
              style={styles.supportRow}
              onPress={() => abrirEnlace('mailto:soporte@rutaviajera.com?subject=Soporte%20App')}
              activeOpacity={0.75}
            >
              <View style={[styles.supportIconBox, { backgroundColor: '#EFF6FF' }]}>
                <Ionicons name="mail-outline" size={22} color="#2563EB" />
              </View>
              <View style={styles.supportInfo}>
                <Text style={styles.supportTitle}>Correo de soporte</Text>
                <Text style={styles.supportDetail}>soporte@rutaviajera.com</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
            </TouchableOpacity>

            <View style={styles.rowDivider} />

            {/* Central telefónica */}
            <TouchableOpacity
              style={styles.supportRow}
              onPress={() => abrirEnlace('tel:+51015550199')}
              activeOpacity={0.75}
            >
              <View style={[styles.supportIconBox, { backgroundColor: '#FEF3C7' }]}>
                <Ionicons name="call-outline" size={22} color="#D97706" />
              </View>
              <View style={styles.supportInfo}>
                <Text style={styles.supportTitle}>Central telefónica</Text>
                <Text style={styles.supportDetail}>(01) 555-0199 • 8:00 a.m. - 8:00 p.m.</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 36,
  },
  mainWrapper: {
    width: '100%',
    maxWidth: 460,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  iconBackBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  headerInfo: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  companyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 22,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 14,
  },
  logoBadge: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  companyName: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: 0.8,
  },
  companyTag: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
    marginTop: 2,
  },
  companyDesc: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 21,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    paddingVertical: 12,
    marginTop: 16,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 26,
    backgroundColor: '#E2E8F0',
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionHint: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  socialGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  socialCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  socialIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  socialName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  socialUser: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  supportCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 6,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  supportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  supportIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  supportInfo: {
    flex: 1,
  },
  supportTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  supportDetail: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
  },
});