import { Ionicons } from '@expo/vector-icons';
import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { db } from '../firebase/firebase';

export default function Crud() {
  const [productos, setProductos] = useState<any[]>([]);
  const [nombre, setNombre] = useState<string>('');
  const [precio, setPrecio] = useState<string>('');
  const [categoria, setCategoria] = useState<string>('');
  const [stock, setStock] = useState<string>('');
  const [editId, setEditId] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const cargarProductos = async () => {
    setLoading(true);
    try {
      const snapshot = await getDocs(collection(db, 'productos'));
      const lista: any[] = [];
      snapshot.forEach((docItem) => {
        lista.push({ id: docItem.id, ...docItem.data() });
      });
      setProductos(lista);
    } catch (error) {
      alert('Error al cargar los productos..');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const handleGuardar = async () => {
    if (!nombre.trim() || !precio.trim() || !categoria.trim() || !stock.trim()) {
      alert('Completa todos los campos..');
      return;
    }

    setLoading(true);
    try {
      if (editId !== '') {
        await updateDoc(doc(db, 'productos', editId), {
          nombre: nombre.trim(),
          precio: precio.trim(),
          categoria: categoria.trim(),
          stock: stock.trim(),
        });
        alert('Producto actualizado..');
        setEditId('');
      } else {
        await addDoc(collection(db, 'productos'), {
          nombre: nombre.trim(),
          precio: precio.trim(),
          categoria: categoria.trim(),
          stock: stock.trim(),
        });
        alert('Producto guardado..');
      }

      setNombre('');
      setPrecio('');
      setCategoria('');
      setStock('');
      cargarProductos();
    } catch (error) {
      alert('No se pudo guardar..');
    } finally {
      setLoading(false);
    }
  };

  const handleEditar = (item: any) => {
    setEditId(item.id);
    setNombre(item.nombre);
    setPrecio(String(item.precio));
    setCategoria(item.categoria);
    setStock(String(item.stock));
  };

  const handleCancelar = () => {
    setEditId('');
    setNombre('');
    setPrecio('');
    setCategoria('');
    setStock('');
  };

  const handleEliminar = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'productos', id));
      alert('Producto eliminado..');
      cargarProductos();
    } catch (error) {
      alert('No se pudo eliminar..');
    }
  };

  const isEditing = editId !== '';

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.screen}
    >
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={cargarProductos} colors={['#2563EB']} />
        }
      >
        <View style={styles.mainWrapper}>
          {/* Cabecera azul */}
          <View style={styles.header}>
            <View style={styles.logoBadge}>
              <Ionicons name="bag-handle-outline" size={30} color="#2563EB" />
            </View>
            <Text style={styles.title}>Productos</Text>
            <Text style={styles.subtitle}>Registra, actualiza y controla tu catálogo</Text>
          </View>

          {/* Tarjeta del formulario */}
          <View style={[styles.formCard, isEditing && styles.formCardEditing]}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>
                {isEditing ? 'Editar producto' : 'Nuevo producto'}
              </Text>
              {isEditing && (
                <View style={styles.editingBadge}>
                  <Ionicons name="create-outline" size={14} color="#D97706" />
                  <Text style={styles.editingBadgeText}>Modo edición</Text>
                </View>
              )}
            </View>

            {/* Nombre */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nombre</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="cube-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                <TextInput
                  placeholder="Coloca el nombre"
                  placeholderTextColor="#94A3B8"
                  style={styles.input}
                  onChangeText={(text) => setNombre(text)}
                  value={nombre}
                />
              </View>
            </View>

            {/* Fila Precio y Stock */}
            <View style={styles.rowInputs}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>Precio (S/)</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons name="cash-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                  <TextInput
                    placeholder="Ej. 50"
                    placeholderTextColor="#94A3B8"
                    style={styles.input}
                    keyboardType="numeric"
                    onChangeText={(text) => setPrecio(text)}
                    value={precio}
                  />
                </View>
              </View>

              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>Stock</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons name="layers-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                  <TextInput
                    placeholder="Ej. 10"
                    placeholderTextColor="#94A3B8"
                    style={styles.input}
                    keyboardType="numeric"
                    onChangeText={(text) => setStock(text)}
                    value={stock}
                  />
                </View>
              </View>
            </View>

            {/* Categoría */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Categoría</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="pricetag-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                <TextInput
                  placeholder="Coloca la categoría"
                  placeholderTextColor="#94A3B8"
                  style={styles.input}
                  onChangeText={(text) => setCategoria(text)}
                  value={categoria}
                />
              </View>
            </View>

            {/* Botón Guardar / Actualizar */}
            <TouchableOpacity
              style={[
                styles.primaryButton,
                isEditing && styles.updateButton,
                loading && styles.primaryButtonDisabled,
              ]}
              onPress={handleGuardar}
              disabled={loading}
              activeOpacity={0.85}
            >
              <Ionicons
                name={isEditing ? 'checkmark-done-outline' : 'save-outline'}
                size={20}
                color="#FFFFFF"
              />
              <Text style={styles.primaryButtonText}>
                {isEditing ? 'Actualizar producto' : 'Guardar producto'}
              </Text>
            </TouchableOpacity>

            {/* Botón Cancelar edición */}
            {isEditing && (
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={handleCancelar}
                activeOpacity={0.75}
              >
                <Ionicons name="close-circle-outline" size={18} color="#64748B" />
                <Text style={styles.cancelButtonText}>Cancelar edición</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Encabezado de lista */}
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleGroup}>
              <Text style={styles.sectionTitle}>Lista de productos</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countBadgeText}>{productos.length}</Text>
              </View>
            </View>

            <TouchableOpacity onPress={cargarProductos} disabled={loading} style={styles.refreshBtn}>
              <Ionicons name="refresh-outline" size={16} color="#2563EB" />
              <Text style={styles.refreshText}>Actualizar</Text>
            </TouchableOpacity>
          </View>

          {/* Lista de productos */}
          {loading && productos.length === 0 ? (
            <View style={styles.emptyBox}>
              <ActivityIndicator size="small" color="#2563EB" />
              <Text style={styles.emptyText}>Cargando productos...</Text>
            </View>
          ) : productos.length === 0 ? (
            <View style={styles.emptyBox}>
              <Ionicons name="cube-outline" size={28} color="#94A3B8" />
              <Text style={styles.emptyText}>No hay productos registrados</Text>
            </View>
          ) : (
            productos.map((item) => (
              <View key={item.id} style={styles.productCard}>
                <View style={styles.productTopRow}>
                  <View style={styles.productIconBox}>
                    <Ionicons name="cube" size={22} color="#2563EB" />
                  </View>

                  <View style={styles.productInfo}>
                    <Text style={styles.productName}>{item.nombre}</Text>
                    <View style={styles.badgesRow}>
                      <View style={styles.categoryBadge}>
                        <Text style={styles.categoryBadgeText}>{item.categoria}</Text>
                      </View>
                      <View style={styles.stockBadge}>
                        <Text style={styles.stockBadgeText}>Stock: {item.stock}</Text>
                      </View>
                    </View>
                  </View>

                  <Text style={styles.priceText}>S/ {item.precio}</Text>
                </View>

                <View style={styles.cardDivider} />

                <View style={styles.actionsRow}>
                  <TouchableOpacity
                    style={styles.editBtn}
                    onPress={() => handleEditar(item)}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="create-outline" size={16} color="#2563EB" />
                    <Text style={styles.editBtnText}>Editar</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteBtn}
                    onPress={() => handleEliminar(item.id)}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="trash-outline" size={16} color="#EF4444" />
                    <Text style={styles.deleteBtnText}>Eliminar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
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
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 36,
  },
  mainWrapper: {
    width: '100%',
    maxWidth: 460,
  },
  header: {
    alignItems: 'center',
    backgroundColor: '#2563EB',
    padding: 24,
    borderRadius: 20,
    marginBottom: 16,
  },
  logoBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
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
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 22,
  },
  formCardEditing: {
    borderWidth: 1.5,
    borderColor: '#F59E0B',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  editingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 4,
  },
  editingBadgeText: {
    color: '#B45309',
    fontSize: 12,
    fontWeight: 'bold',
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 12,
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
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
    height: '100%',
  },
  primaryButton: {
    marginTop: 6,
    width: '100%',
    height: 50,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  updateButton: {
    backgroundColor: '#D97706',
  },
  primaryButtonDisabled: {
    opacity: 0.65,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cancelButton: {
    flexDirection: 'row',
    marginTop: 12,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  cancelButtonText: {
    color: '#64748B',
    fontWeight: 'bold',
    fontSize: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  countBadge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 9,
    paddingVertical: 2,
    borderRadius: 12,
  },
  countBadgeText: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 12,
  },
  refreshBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  refreshText: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 13,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 8,
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  productTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  productIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 5,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  categoryBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  categoryBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#475569',
  },
  stockBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  stockBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#059669',
  },
  priceText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 10,
    gap: 5,
  },
  editBtnText: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 13,
  },
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 10,
    gap: 5,
  },
  deleteBtnText: {
    color: '#EF4444',
    fontWeight: 'bold',
    fontSize: 13,
  },
});