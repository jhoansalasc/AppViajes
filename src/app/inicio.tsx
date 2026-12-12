import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { signOut } from 'firebase/auth';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../firebase/firebase';

export default function Inicio() {
  const [viajes, setViajes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [verProximos, setVerProximos] = useState(true); // Pestaña seleccionada

  // Trae los viajes del usuario desde Firestore
  const cargarViajes = async () => {
    const user = auth.currentUser;
    if (!user) {
      router.replace('/login');
      return;
    }

    setLoading(true);
    try {
      const q = query(collection(db, 'viajes'), where('userId', '==', user.uid));
      const snapshot = await getDocs(q);
      const lista: any[] = [];
      snapshot.forEach((doc) => {
        lista.push({ id: doc.id, ...doc.data() });
      });
      setViajes(lista);
    } catch (error) {
      alert('Error al cargar los viajes.');
    } finally {
      setLoading(false);
    }
  };

  // Carga los viajes al abrir la pantalla
  useEffect(() => {
    cargarViajes();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/login');
  };

  // Fecha de hoy en Perú (5 horas menos que la hora UTC)
  const fecha = new Date();
  fecha.setHours(fecha.getHours() - 5);
  const hoy = fecha.toISOString().split('T')[0];

  // Separa los viajes según su fecha final
  const proximos = viajes.filter((v) => v.fechaFin >= hoy);
  const pasados = viajes.filter((v) => v.fechaFin < hoy);
  const listaVisible = verProximos ? proximos : pasados;

  return (
    <ScrollView style={styles.pantalla} contentContainerStyle={styles.contenido}>
      {/* Cabecera */}
      <View style={styles.header}>
        <Text style={styles.titulo}>Mis Viajes</Text>

        <TouchableOpacity style={styles.botonIcono} onPress={cargarViajes}>
          <Ionicons name="refresh-outline" size={20} color="#2563EB" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonIcono} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
        </TouchableOpacity>
      </View>

      {/* Tarjeta azul */}
      <View style={styles.resumen}>
        <Text style={styles.numero}>{proximos.length}</Text>
        <Text style={styles.resumenTexto}>Viajes próximos</Text>

        <TouchableOpacity style={styles.botonCrear} onPress={() => router.push('/nuevoviaje')}>
          <Text style={styles.botonCrearTexto}>+ Crear nuevo viaje</Text>
        </TouchableOpacity>
      </View>

      {/* Pestañas */}
      <View style={styles.pestanas}>
        <TouchableOpacity
          style={[styles.pestana, verProximos && styles.pestanaActiva]}
          onPress={() => setVerProximos(true)}
        >
          <Text style={styles.pestanaTexto}>Próximos ({proximos.length})</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.pestana, !verProximos && styles.pestanaActiva]}
          onPress={() => setVerProximos(false)}
        >
          <Text style={styles.pestanaTexto}>Pasados ({pasados.length})</Text>
        </TouchableOpacity>
      </View>

      {/* Mensaje cuando no hay nada que mostrar */}
      {listaVisible.length === 0 && (
        <Text style={styles.vacio}>{loading ? 'Cargando...' : 'No hay viajes para mostrar'}</Text>
      )}

      {/* Tarjetas de los viajes */}
      {listaVisible.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.tarjeta}
          onPress={() => router.push({ pathname: '/detalleviaje', params: { id: item.id } })}
        >
          <View style={styles.icono}>
            <Ionicons name="airplane-outline" size={24} color="#2563EB" />
          </View>

          <View style={styles.info}>
            <Text style={styles.destino}>{item.destino}</Text>
            <Text style={styles.detalle}>
              {item.fechaInicio} → {item.fechaFin}
            </Text>
            <Text style={styles.detalle}>{item.tipo}</Text>
          </View>

          <Ionicons name="chevron-forward" size={20} color="#CBD5E1" />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: '#F8FAFC' },
  contenido: { padding: 20, width: '100%', maxWidth: 480, alignSelf: 'center' },

  // Cabecera
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 },
  titulo: { flex: 1, fontSize: 28, fontWeight: 'bold', color: '#0F172A' },
  botonIcono: { backgroundColor: '#FFFFFF', padding: 10, borderRadius: 20 },

  // Tarjeta azul
  resumen: { backgroundColor: '#2563EB', padding: 20, borderRadius: 20, marginBottom: 20 },
  numero: { fontSize: 40, fontWeight: 'bold', color: '#FFFFFF' },
  resumenTexto: { fontSize: 16, color: '#FFFFFF', marginBottom: 15 },
  botonCrear: { backgroundColor: '#FFFFFF', padding: 14, borderRadius: 12, alignItems: 'center' },
  botonCrearTexto: { color: '#2563EB', fontWeight: 'bold' },

  // Pestañas
  pestanas: { flexDirection: 'row', backgroundColor: '#E2E8F0', padding: 4, borderRadius: 12, marginBottom: 15 },
  pestana: { flex: 1, padding: 10, borderRadius: 10, alignItems: 'center' },
  pestanaActiva: { backgroundColor: '#FFFFFF' },
  pestanaTexto: { fontWeight: 'bold', color: '#334155' },

  // Tarjetas de viajes
  vacio: { textAlign: 'center', color: '#64748B', marginTop: 30 },
  tarjeta: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', padding: 15, borderRadius: 16, marginBottom: 12 },
  icono: { backgroundColor: '#EFF6FF', padding: 12, borderRadius: 12, marginRight: 12 },
  info: { flex: 1 },
  destino: { fontSize: 16, fontWeight: 'bold', color: '#0F172A' },
  detalle: { fontSize: 13, color: '#64748B', marginTop: 3 },
});