import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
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

export default function Signup() {
  const [nombres, setNombres] = useState<string>('');
  const [celular, setCelular] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleRegistro = async () => {
    if (!nombres.trim() || !celular.trim() || !email.trim() || !password.trim()) {
      alert('Completa todos los campos..');
      return;
    }

    if (password.length < 6) {
      alert('La contraseña debe tener al menos 6 caracteres..');
      return;
    }

    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);

      await addDoc(collection(db, 'usuarios'), {
        uid: userCredential.user.uid,
        nombres: nombres.trim(),
        celular: celular.trim(),
        email: email.trim(),
      });

      alert('Usuario registrado correctamente..');
      router.replace('/inicio');
    } catch (error: any) {
      alert('Error al registrar: ' + error.message);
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
            <Ionicons name="person-add" size={32} color="#2563EB" />
          </View>
          <Text style={styles.title}>Crear cuenta</Text>
          <Text style={styles.subtitle}>Regístrate para empezar a planificar tus viajes</Text>
        </View>

        {/* Tarjeta del formulario */}
        <View style={styles.card}>
          {/* Nombres */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nombres</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="person-outline" size={20} color="#2563EB" style={styles.inputIcon} />
              <TextInput
                placeholder="Coloca tus nombres"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                onChangeText={(text) => setNombres(text)}
                value={nombres}
              />
            </View>
          </View>

          {/* Celular */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Celular</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="call-outline" size={20} color="#2563EB" style={styles.inputIcon} />
              <TextInput
                placeholder="Coloca tu celular"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                keyboardType="numeric"
                onChangeText={(text) => setCelular(text)}
                value={celular}
              />
            </View>
          </View>

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Correo electrónico</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="mail-outline" size={20} color="#2563EB" style={styles.inputIcon} />
              <TextInput
                placeholder="ejemplo@correo.com"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
                onChangeText={(text) => setEmail(text)}
                value={email}
              />
            </View>
          </View>

          {/* Contraseña */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Contraseña</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={20} color="#2563EB" style={styles.inputIcon} />
              <TextInput
                placeholder="Mínimo 6 caracteres"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                secureTextEntry={!showPassword}
                onChangeText={(text) => setPassword(text)}
                value={password}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color="#64748B"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Botón Registrarme */}
          <TouchableOpacity
            style={[styles.primaryButton, loading && styles.primaryButtonDisabled]}
            onPress={handleRegistro}
            disabled={loading}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>
              {loading ? 'Registrando...' : 'Registrarme'}
            </Text>
          </TouchableOpacity>

          {/* Enlace a Login */}
          <View style={styles.footerGroup}>
            <Text style={styles.footerPrompt}>¿Ya tienes una cuenta? </Text>
            <TouchableOpacity onPress={() => router.replace('/login')}>
              <Text style={styles.footerLink}>Iniciar sesión</Text>
            </TouchableOpacity>
          </View>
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
    maxWidth: 400,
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
    maxWidth: 400,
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
  primaryButton: {
    marginTop: 8,
    width: '100%',
    height: 50,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    backgroundColor: '#93C5FD',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footerGroup: {
    flexDirection: 'row',
    marginTop: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerPrompt: {
    color: '#64748B',
    fontSize: 14,
  },
  footerLink: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 14,
  },
});