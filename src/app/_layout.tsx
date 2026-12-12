import { Ionicons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        // Barra superior del mismo color que el fondo, sin línea ni sombra
        headerStyle: {
          backgroundColor: '#F8FAFC',
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 0,
        },
        headerTintColor: '#0F172A',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
          color: '#0F172A',
        },
        // Menú lateral: la opción elegida se pinta de azul
        drawerStyle: {
          backgroundColor: '#FFFFFF',
          width: 270,
        },
        drawerActiveTintColor: '#FFFFFF',
        drawerActiveBackgroundColor: '#2563EB',
        drawerInactiveTintColor: '#475569',
        drawerLabelStyle: {
          fontWeight: 'bold',
          fontSize: 15,
        },
        drawerItemStyle: {
          borderRadius: 12,
          marginHorizontal: 10,
          marginVertical: 3,
        },
      }}
    >
      {/* Pantallas principales del menú lateral */}
      <Drawer.Screen
        name="inicio"
        options={{
          drawerLabel: 'Mis Viajes',
          title: 'Mis Viajes',
          headerTitle: '', // La pantalla ya muestra su título
          drawerIcon: ({ color, size }) => (
            <Ionicons name="airplane-outline" size={size} color={color as string} />
          ),
        }}
      />

      <Drawer.Screen
        name="nuevoviaje"
        options={{
          drawerLabel: 'Nuevo Viaje',
          title: 'Nuevo Viaje',
          headerTitle: '',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="add-circle-outline" size={size} color={color as string} />
          ),
        }}
      />

      <Drawer.Screen
        name="crud"
        options={{
          drawerLabel: 'Productos',
          title: 'Productos',
          headerTitle: '',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="bag-handle-outline" size={size} color={color as string} />
          ),
        }}
      />

      <Drawer.Screen
        name="sobre-app"
        options={{
          drawerLabel: 'Sobre la App',
          title: 'Sobre la App',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="information-circle-outline" size={size} color={color as string} />
          ),
        }}
      />

      <Drawer.Screen
        name="sobre-nosotros"
        options={{
          drawerLabel: 'Nosotros y Soporte',
          title: 'Sobre Nosotros',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="help-buoy-outline" size={size} color={color as string} />
          ),
        }}
      />

      {/* Pantallas de autenticación */}
      <Drawer.Screen
        name="login"
        options={{
          headerShown: false,
          drawerLabel: 'Login',
          title: 'Iniciar Sesión',
          drawerItemStyle: {
            display: 'none',
          },
        }}
      />

      <Drawer.Screen
        name="signup"
        options={{
          headerShown: false,
          drawerLabel: 'Registro',
          title: 'Crear Cuenta',
          drawerItemStyle: {
            display: 'none',
          },
        }}
      />

      {/* Pantallas internas ocultas del menú */}
      <Drawer.Screen
        name="index"
        options={{
          headerShown: false,
          drawerItemStyle: {
            display: 'none',
          },
        }}
      />

      <Drawer.Screen
        name="detalleviaje"
        options={{
          headerShown: false,
          title: 'Detalle del Viaje',
          drawerItemStyle: {
            display: 'none',
          },
        }}
      />
    </Drawer>
  );
}