import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { addDoc, collection } from 'firebase/firestore';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { auth, db } from '../firebase/firebase';

export default function CrearViaje() {
  const [destino, setDestino] = useState<string>('');
  const [fechaInicio, setFechaInicio] = useState<string>('');
  const [fechaFin, setFechaFin] = useState<string>('');
  const [tipo, setTipo] = useState<string>('nacional');
  const [loading, setLoading] = useState<boolean>(false);

  const handleGuardarViaje = async () => {
    if (!destino.trim() || !fechaInicio.trim() || !fechaFin.trim()) {
      alert('Completa todos los campos..');
      return;
    }

    const user = auth.currentUser;
    if (!user) return;

    setLoading(true);
    try {
      const docRef = await addDoc(collection(db, 'viajes'), {
        userId: user.uid,
        destino: destino.trim(),
        fechaInicio: fechaInicio.trim(),
        fechaFin: fechaFin.trim(),
        tipo: tipo,
      });

      let listaPlantilla: string[] = [];
      if (tipo === 'internacional') {
        listaPlantilla = [
          'Pasaporte',
          'Pasajes de avión',
          'Adaptador de corriente',
          'Maleta grande',
          'Seguro de viaje',
        ];
      } else {
        listaPlantilla = [
          'Zapatillas cómodas',
          'Cargador portátil',
          'DNI',
          'Mochila',
          'Paraguas',
        ];
      }

      for (let i = 0; i < listaPlantilla.length; i++) {
        await addDoc(collection(db, 'equipaje'), {
          viajeId: docRef.id,
          item: listaPlantilla[i],
          completado: false,
        });
      }

      alert('Viaje registrado correctamente..');
      router.replace('/inicio');
    } catch (error) {
      alert('No se pudo guardar el viaje..');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.screen}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Cabecera azul */}
        <View style={styles.header}>
          <View style={styles.logoBadge}>
            <Ionicons name="map-outline" size={32} color="#2563EB" />
          </View>
          <Text style={styles.title}>Nuevo viaje</Text>
          <Text style={styles.subtitle}>Registra tu destino y genera tu lista inicial</Text>
        </View>

        {/* Tarjeta del formulario */}
        <View style={styles.card}>
          {/* Destino */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Destino</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="location-outline" size={20} color="#2563EB" style={styles.inputIcon} />
              <TextInput
                placeholder="Ej. Cusco, Perú o Madrid, España"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                onChangeText={(text) => setDestino(text)}
                value={destino}
              />
            </View>
          </View>

          {/* Fecha Inicio */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Fecha de inicio (AAAA-MM-DD)</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="calendar-outline" size={20} color="#2563EB" style={styles.inputIcon} />
              <TextInput
                placeholder="Ej. 2026-12-20"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                onChangeText={(text) => setFechaInicio(text)}
                value={fechaInicio}
              />
            </View>
          </View>

          {/* Fecha Fin */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Fecha de fin (AAAA-MM-DD)</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="calendar-clear-outline" size={20} color="#2563EB" style={styles.inputIcon} />
              <TextInput
                placeholder="Ej. 2026-12-25"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                onChangeText={(text) => setFechaFin(text)}
                value={fechaFin}
              />
            </View>
          </View>

          {/* Tipo de Viaje */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Tipo de viaje</Text>
            <View style={styles.tipoRow}>
              <TouchableOpacity
                style={[styles.tipoBtn, tipo === 'nacional' && styles.tipoBtnActive]}
                onPress={() => setTipo('nacional')}
                activeOpacity={0.8}
              >
                <Ionicons
                  name="trail-sign-outline"
                  size={20}
                  color={tipo === 'nacional' ? '#FFFFFF' : '#475569'}
                />
                <Text style={[styles.tipoBtnText, tipo === 'nacional' && styles.tipoBtnTextActive]}>
                  Nacional
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.tipoBtn, tipo === 'internacional' && styles.tipoBtnActive]}
                onPress={() => setTipo('internacional')}
                activeOpacity={0.8}
              >
                <Ionicons
                  name="airplane-outline"
                  size={20}
                  color={tipo === 'internacional' ? '#FFFFFF' : '#475569'}
                />
                <Text
                  style={[styles.tipoBtnText, tipo === 'internacional' && styles.tipoBtnTextActive]}
                >
                  Internacional
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.helperBox}>
              <Ionicons name="briefcase-outline" size={16} color="#2563EB" />
              <Text style={styles.helperText}>
                Se creará automáticamente una lista de equipaje{' '}
                {tipo === 'internacional' ? 'internacional' : 'nacional'}.
              </Text>
            </View>
          </View>

          {/* Botón Guardar */}
          <TouchableOpacity
            style={[styles.primaryButton, loading && styles.primaryButtonDisabled]}
            onPress={handleGuardarViaje}
            disabled={loading}
            activeOpacity={0.85}
          >
            <Ionicons name="checkmark-circle-outline" size={20} color="#FFFFFF" />
            <Text style={styles.primaryButtonText}>
              {loading ? 'Guardando...' : 'Guardar viaje'}
            </Text>
          </TouchableOpacity>

          {/* Botón Volver */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.replace('/inicio')}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back-outline" size={18} color="#64748B" />
            <Text style={styles.backButtonText}>Volver a mis viajes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
    backgroundColor: '#2563EB',
    padding: 24,
    borderRadius: 20,
    marginBottom: 16,
  },
  logoBadge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#DBEAFE',
    marginTop: 4,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 50,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
    height: '100%',
  },
  tipoRow: {
    flexDirection: 'row',
    gap: 10,
  },
  tipoBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#F1F5F9',
    paddingVertical: 13,
    borderRadius: 12,
  },
  tipoBtnActive: {
    backgroundColor: '#2563EB',
  },
  tipoBtnText: {
    color: '#475569',
    fontWeight: 'bold',
    fontSize: 14,
  },
  tipoBtnTextActive: {
    color: '#FFFFFF',
  },
  helperBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
    gap: 8,
  },
  helperText: {
    flex: 1,
    fontSize: 12,
    color: '#1E40AF',
  },
  primaryButton: {
    marginTop: 6,
    height: 50,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  primaryButtonDisabled: {
    backgroundColor: '#93C5FD',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  backButton: {
    flexDirection: 'row',
    marginTop: 14,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  backButtonText: {
    color: '#64748B',
    fontWeight: 'bold',
    fontSize: 14,
  },
});