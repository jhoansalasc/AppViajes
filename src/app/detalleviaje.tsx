import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, query, updateDoc, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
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
import { db } from '../firebase/firebase';

export default function DetalleViaje() {
  const { id } = useLocalSearchParams();
  const viajeId = String(id);

  const [viaje, setViaje] = useState<any>(null);
  const [seccion, setSeccion] = useState<string>('itinerario');

  // Itinerario
  const [itinerario, setItinerario] = useState<any[]>([]);
  const [dia, setDia] = useState<string>('');
  const [actividad, setActividad] = useState<string>('');

  // Equipaje
  const [equipaje, setEquipaje] = useState<any[]>([]);
  const [nuevoItem, setNuevoItem] = useState<string>('');

  // Gastos
  const [gastos, setGastos] = useState<any[]>([]);
  const [concepto, setConcepto] = useState<string>('');
  const [monto, setMonto] = useState<string>('');

  // Reservas
  const [reservas, setReservas] = useState<any[]>([]);
  const [tituloReserva, setTituloReserva] = useState<string>('');
  const [codigoReserva, setCodigoReserva] = useState<string>('');

  const cargarTodo = async () => {
    if (!id) return;
    try {
      const docSnap = await getDoc(doc(db, 'viajes', viajeId));
      if (docSnap.exists()) {
        setViaje({ id: docSnap.id, ...docSnap.data() });
      }

      const qIt = query(collection(db, 'itinerario'), where('viajeId', '==', viajeId));
      const snapIt = await getDocs(qIt);
      const listIt: any[] = [];
      snapIt.forEach((d) => listIt.push({ id: d.id, ...d.data() }));
      setItinerario(listIt);

      const qEq = query(collection(db, 'equipaje'), where('viajeId', '==', viajeId));
      const snapEq = await getDocs(qEq);
      const listEq: any[] = [];
      snapEq.forEach((d) => listEq.push({ id: d.id, ...d.data() }));
      setEquipaje(listEq);

      const qGa = query(collection(db, 'gastos'), where('viajeId', '==', viajeId));
      const snapGa = await getDocs(qGa);
      const listGa: any[] = [];
      snapGa.forEach((d) => listGa.push({ id: d.id, ...d.data() }));
      setGastos(listGa);

      const qRe = query(collection(db, 'reservas'), where('viajeId', '==', viajeId));
      const snapRe = await getDocs(qRe);
      const listRe: any[] = [];
      snapRe.forEach((d) => listRe.push({ id: d.id, ...d.data() }));
      setReservas(listRe);
    } catch (error) {
      alert('Error al cargar el detalle..');
    }
  };

  useEffect(() => {
    cargarTodo();
  }, [id]);

  // Funciones Itinerario
  const agregarActividad = async () => {
    if (!dia.trim() || !actividad.trim()) {
      alert('Completa día y actividad..');
      return;
    }
    await addDoc(collection(db, 'itinerario'), {
      viajeId: viajeId,
      dia: dia.trim(),
      actividad: actividad.trim(),
    });
    setDia('');
    setActividad('');
    cargarTodo();
  };

  const eliminarActividad = async (itemId: string) => {
    await deleteDoc(doc(db, 'itinerario', itemId));
    cargarTodo();
  };

  // Funciones Equipaje
  const agregarEquipaje = async () => {
    if (!nuevoItem.trim()) return;
    await addDoc(collection(db, 'equipaje'), {
      viajeId: viajeId,
      item: nuevoItem.trim(),
      completado: false,
    });
    setNuevoItem('');
    cargarTodo();
  };

  const cambiarEstadoEquipaje = async (item: any) => {
    await updateDoc(doc(db, 'equipaje', item.id), {
      completado: !item.completado,
    });
    cargarTodo();
  };

  const cargarPlantilla = async (tipoP: string) => {
    let items: string[] = [];
    if (tipoP === 'ciudad') {
      items = ['Zapatillas cómodas', 'Cargador', 'DNI', 'Mochila'];
    } else {
      items = ['Pasaporte', 'Pasajes de avión', 'Adaptador', 'Maleta grande'];
    }

    for (let i = 0; i < items.length; i++) {
      await addDoc(collection(db, 'equipaje'), {
        viajeId: viajeId,
        item: items[i],
        completado: false,
      });
    }
    cargarTodo();
  };

  // Funciones Gastos
  const agregarGasto = async () => {
    if (!concepto.trim() || !monto.trim()) {
      alert('Completa concepto y monto..');
      return;
    }
    await addDoc(collection(db, 'gastos'), {
      viajeId: viajeId,
      concepto: concepto.trim(),
      monto: Number(monto),
    });
    setConcepto('');
    setMonto('');
    cargarTodo();
  };

  const eliminarGasto = async (itemId: string) => {
    await deleteDoc(doc(db, 'gastos', itemId));
    cargarTodo();
  };

  // Funciones Reservas
  const agregarReserva = async () => {
    if (!tituloReserva.trim() || !codigoReserva.trim()) {
      alert('Completa título y código..');
      return;
    }
    await addDoc(collection(db, 'reservas'), {
      viajeId: viajeId,
      titulo: tituloReserva.trim(),
      codigo: codigoReserva.trim(),
    });
    setTituloReserva('');
    setCodigoReserva('');
    cargarTodo();
  };

  const eliminarReserva = async (itemId: string) => {
    await deleteDoc(doc(db, 'reservas', itemId));
    cargarTodo();
  };

  const eliminarViaje = async () => {
    await deleteDoc(doc(db, 'viajes', viajeId));
    alert('Viaje eliminado..');
    router.replace('/inicio');
  };

  let totalGastos = 0;
  for (let i = 0; i < gastos.length; i++) {
    totalGastos = totalGastos + Number(gastos[i].monto || 0);
  }

  const tabs = [
    { key: 'itinerario', label: 'Itinerario', icon: 'calendar-outline' as const },
    { key: 'equipaje', label: 'Equipaje', icon: 'briefcase-outline' as const },
    { key: 'gastos', label: 'Gastos', icon: 'wallet-outline' as const },
    { key: 'reservas', label: 'Reservas', icon: 'ticket-outline' as const },
  ];

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.screen}
    >
      <View style={styles.mainWrapper}>
        {/* Cabecera azul con botón volver y datos del viaje */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconBackBtn}
            onPress={() => router.replace('/inicio')}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={22} color="#2563EB" />
          </TouchableOpacity>

          <View style={styles.headerInfo}>
            <Text style={styles.title} numberOfLines={1}>
              {viaje ? viaje.destino : 'Detalle del viaje'}
            </Text>
            {viaje ? (
              <Text style={styles.subtitle}>
                {viaje.fechaInicio} → {viaje.fechaFin} • {viaje.tipo}
              </Text>
            ) : (
              <Text style={styles.subtitle}>Organiza los detalles de tu ruta</Text>
            )}
          </View>
        </View>

        {/* Barra de pestañas */}
        <View style={styles.tabBar}>
          {tabs.map((tab) => {
            const active = seccion === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                style={[styles.tabBtn, active && styles.tabBtnActive]}
                onPress={() => setSeccion(tab.key)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={tab.icon}
                  size={18}
                  color={active ? '#2563EB' : '#64748B'}
                />
                <Text style={[styles.tabText, active && styles.tabTextActive]}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <ScrollView
          style={styles.scrollArea}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* SECCIÓN ITINERARIO */}
          {seccion === 'itinerario' && (
            <View>
              <View style={styles.formCard}>
                <Text style={styles.cardTitle}>Nueva actividad</Text>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Día</Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons name="time-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                    <TextInput
                      placeholder="Ej. Día 1"
                      placeholderTextColor="#94A3B8"
                      style={styles.input}
                      onChangeText={(text) => setDia(text)}
                      value={dia}
                    />
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Actividad</Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons name="compass-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                    <TextInput
                      placeholder="Ej. Visita al centro histórico"
                      placeholderTextColor="#94A3B8"
                      style={styles.input}
                      onChangeText={(text) => setActividad(text)}
                      value={actividad}
                    />
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={agregarActividad}
                  activeOpacity={0.85}
                >
                  <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
                  <Text style={styles.primaryButtonText}>Agregar actividad</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Actividades ({itinerario.length})</Text>
              </View>

              {itinerario.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Ionicons name="calendar-clear-outline" size={26} color="#94A3B8" />
                  <Text style={styles.emptyText}>Aún no hay actividades registradas</Text>
                </View>
              ) : (
                itinerario.map((item) => (
                  <View key={item.id} style={styles.itemCard}>
                    <View style={styles.itemLeft}>
                      <View style={styles.dayBadge}>
                        <Text style={styles.dayBadgeText}>{item.dia}</Text>
                      </View>
                      <Text style={styles.itemMainText}>{item.actividad}</Text>
                    </View>

                    <TouchableOpacity
                      style={styles.deleteIconBtn}
                      onPress={() => eliminarActividad(item.id)}
                    >
                      <Ionicons name="trash-outline" size={18} color="#EF4444" />
                    </TouchableOpacity>
                  </View>
                ))
              )}
            </View>
          )}

          {/* SECCIÓN EQUIPAJE */}
          {seccion === 'equipaje' && (
            <View>
              <View style={styles.formCard}>
                <Text style={styles.cardTitle}>Plantillas rápidas</Text>
                <View style={styles.templateRow}>
                  <TouchableOpacity
                    style={styles.templateBtn}
                    onPress={() => cargarPlantilla('ciudad')}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="business-outline" size={18} color="#2563EB" />
                    <Text style={styles.templateBtnText}>+ Ciudad</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.templateBtn}
                    onPress={() => cargarPlantilla('pais')}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="airplane-outline" size={18} color="#2563EB" />
                    <Text style={styles.templateBtnText}>+ País</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.divider} />

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Nuevo artículo</Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons name="bag-add-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                    <TextInput
                      placeholder="Ej. Lentes de sol"
                      placeholderTextColor="#94A3B8"
                      style={styles.input}
                      onChangeText={(text) => setNuevoItem(text)}
                      value={nuevoItem}
                    />
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={agregarEquipaje}
                  activeOpacity={0.85}
                >
                  <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
                  <Text style={styles.primaryButtonText}>Agregar al equipaje</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Lista de equipaje ({equipaje.length})</Text>
              </View>

              {equipaje.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Ionicons name="briefcase-outline" size={26} color="#94A3B8" />
                  <Text style={styles.emptyText}>Tu maleta está vacía por ahora</Text>
                </View>
              ) : (
                equipaje.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={[styles.checkCard, item.completado && styles.checkCardDone]}
                    onPress={() => cambiarEstadoEquipaje(item)}
                    activeOpacity={0.75}
                  >
                    <Ionicons
                      name={item.completado ? 'checkbox' : 'square-outline'}
                      size={24}
                      color={item.completado ? '#16A34A' : '#94A3B8'}
                    />
                    <Text
                      style={[
                        styles.checkItemText,
                        item.completado && styles.checkItemTextDone,
                      ]}
                    >
                      {item.item}
                    </Text>
                    <View
                      style={[
                        styles.statusPill,
                        item.completado ? styles.statusPillDone : styles.statusPillPending,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusPillText,
                          item.completado ? styles.statusPillTextDone : styles.statusPillTextPending,
                        ]}
                      >
                        {item.completado ? 'Listo' : 'Pendiente'}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))
              )}
            </View>
          )}

          {/* SECCIÓN GASTOS */}
          {seccion === 'gastos' && (
            <View>
              {/* Resumen de total gastado */}
              <View style={styles.totalCard}>
                <View>
                  <Text style={styles.totalLabel}>Total gastado</Text>
                  <Text style={styles.totalAmount}>S/ {totalGastos}</Text>
                </View>
                <View style={styles.totalIconBox}>
                  <Ionicons name="cash-outline" size={28} color="#2563EB" />
                </View>
              </View>

              <View style={styles.formCard}>
                <Text style={styles.cardTitle}>Registrar nuevo gasto</Text>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Concepto</Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons name="receipt-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                    <TextInput
                      placeholder="Ej. Almuerzo o Taxi"
                      placeholderTextColor="#94A3B8"
                      style={styles.input}
                      onChangeText={(text) => setConcepto(text)}
                      value={concepto}
                    />
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Monto (S/)</Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons name="pricetag-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                    <TextInput
                      placeholder="Ej. 45"
                      placeholderTextColor="#94A3B8"
                      style={styles.input}
                      keyboardType="numeric"
                      onChangeText={(text) => setMonto(text)}
                      value={monto}
                    />
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={agregarGasto}
                  activeOpacity={0.85}
                >
                  <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
                  <Text style={styles.primaryButtonText}>Registrar gasto</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Movimientos ({gastos.length})</Text>
              </View>

              {gastos.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Ionicons name="wallet-outline" size={26} color="#94A3B8" />
                  <Text style={styles.emptyText}>No hay gastos registrados</Text>
                </View>
              ) : (
                gastos.map((item) => (
                  <View key={item.id} style={styles.itemCard}>
                    <View style={styles.itemLeft}>
                      <Text style={styles.itemTitleText}>{item.concepto}</Text>
                      <Text style={styles.gastoMontoText}>S/ {item.monto}</Text>
                    </View>

                    <TouchableOpacity
                      style={styles.deleteIconBtn}
                      onPress={() => eliminarGasto(item.id)}
                    >
                      <Ionicons name="trash-outline" size={18} color="#EF4444" />
                    </TouchableOpacity>
                  </View>
                ))
              )}
            </View>
          )}

          {/* SECCIÓN RESERVAS */}
          {seccion === 'reservas' && (
            <View>
              <View style={styles.formCard}>
                <Text style={styles.cardTitle}>Nueva reserva</Text>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Título / Documento</Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons name="document-text-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                    <TextInput
                      placeholder="Ej. Hotel o Vuelo"
                      placeholderTextColor="#94A3B8"
                      style={styles.input}
                      onChangeText={(text) => setTituloReserva(text)}
                      value={tituloReserva}
                    />
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Código o nota</Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons name="qr-code-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                    <TextInput
                      placeholder="Ej. COD-9842"
                      placeholderTextColor="#94A3B8"
                      style={styles.input}
                      onChangeText={(text) => setCodigoReserva(text)}
                      value={codigoReserva}
                    />
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={agregarReserva}
                  activeOpacity={0.85}
                >
                  <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
                  <Text style={styles.primaryButtonText}>Guardar reserva</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Mis reservas ({reservas.length})</Text>
              </View>

              {reservas.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Ionicons name="ticket-outline" size={26} color="#94A3B8" />
                  <Text style={styles.emptyText}>No tienes reservas guardadas</Text>
                </View>
              ) : (
                reservas.map((item) => (
                  <View key={item.id} style={styles.itemCard}>
                    <View style={styles.itemLeft}>
                      <Text style={styles.itemTitleText}>{item.titulo}</Text>
                      <View style={styles.codeBadge}>
                        <Ionicons name="key-outline" size={13} color="#2563EB" />
                        <Text style={styles.codeBadgeText}>{item.codigo}</Text>
                      </View>
                    </View>

                    <TouchableOpacity
                      style={styles.deleteIconBtn}
                      onPress={() => eliminarReserva(item.id)}
                    >
                      <Ionicons name="trash-outline" size={18} color="#EF4444" />
                    </TouchableOpacity>
                  </View>
                ))
              )}
            </View>
          )}

          {/* Acciones inferiores del viaje */}
          <View style={styles.bottomActions}>
            <TouchableOpacity
              style={styles.deleteTripBtn}
              onPress={eliminarViaje}
              activeOpacity={0.8}
            >
              <Ionicons name="trash-outline" size={18} color="#DC2626" />
              <Text style={styles.deleteTripText}>Eliminar este viaje</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.backHomeBtn}
              onPress={() => router.replace('/inicio')}
              activeOpacity={0.7}
            >
              <Ionicons name="arrow-back-outline" size={18} color="#64748B" />
              <Text style={styles.backHomeText}>Volver a inicio</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
  },
  mainWrapper: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2563EB',
    padding: 18,
    borderRadius: 20,
    marginBottom: 14,
    gap: 12,
  },
  iconBackBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 13,
    color: '#DBEAFE',
    marginTop: 2,
    textTransform: 'capitalize',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    padding: 4,
    borderRadius: 14,
    marginBottom: 14,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 11,
    alignItems: 'center',
    gap: 3,
  },
  tabBtnActive: {
    backgroundColor: '#FFFFFF',
  },
  tabText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#64748B',
  },
  tabTextActive: {
    color: '#2563EB',
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 14,
  },
  inputGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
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
    marginTop: 4,
    height: 48,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  sectionHeader: {
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 6,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 16,
    marginBottom: 12,
    gap: 10,
  },
  itemLeft: {
    flex: 1,
  },
  dayBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 8,
    marginBottom: 6,
  },
  dayBadgeText: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 12,
  },
  itemMainText: {
    fontSize: 15,
    color: '#0F172A',
  },
  itemTitleText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 4,
  },
  deleteIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  templateRow: {
    flexDirection: 'row',
    gap: 10,
  },
  templateBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#EFF6FF',
    paddingVertical: 12,
    borderRadius: 12,
  },
  templateBtnText: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 16,
  },
  checkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 16,
    marginBottom: 12,
    gap: 12,
  },
  checkCardDone: {
    backgroundColor: '#F1F5F9',
  },
  checkItemText: {
    flex: 1,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  checkItemTextDone: {
    color: '#64748B',
    textDecorationLine: 'line-through',
  },
  statusPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusPillDone: {
    backgroundColor: '#DCFCE7',
  },
  statusPillPending: {
    backgroundColor: '#FEF3C7',
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  statusPillTextDone: {
    color: '#15803D',
  },
  statusPillTextPending: {
    color: '#B45309',
  },
  totalCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#DBEAFE',
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
  },
  totalLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1E40AF',
  },
  totalAmount: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1E40AF',
    marginTop: 2,
  },
  totalIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gastoMontoText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  codeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    gap: 5,
  },
  codeBadgeText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1D4ED8',
  },
  bottomActions: {
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    gap: 12,
  },
  deleteTripBtn: {
    flexDirection: 'row',
    height: 48,
    backgroundColor: '#FEE2E2',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  deleteTripText: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 15,
  },
  backHomeBtn: {
    flexDirection: 'row',
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  backHomeText: {
    color: '#64748B',
    fontWeight: 'bold',
    fontSize: 14,
  },
});