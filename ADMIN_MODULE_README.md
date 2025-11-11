# Módulo de Administrador - CoffeeShop App

## 📦 Instalación de Dependencias

### 1. Instalar expo-image-picker

El módulo de administrador requiere `expo-image-picker` para seleccionar imágenes desde la galería.

```powershell
cd c:\Users\arman\Desktop\Archivos\Programacion\CoffeeApp\coffeeshop-ui
npx expo install expo-image-picker
```

### 2. Verificar otras dependencias

Las siguientes dependencias ya deberían estar instaladas según tu `package.json`, pero verifica:

- `@tanstack/react-query` ✅
- `axios` ✅
- `expo-router` ✅
- `react-native-safe-area-context` ✅

## ☁️ Configuración de Cloudinary

### Paso 1: Crear cuenta en Cloudinary

1. Ve a [https://cloudinary.com/users/register_free](https://cloudinary.com/users/register_free)
2. Regístrate con tu email (es gratis)
3. Verifica tu email y accede al dashboard

### Paso 2: Obtener credenciales

1. En el dashboard de Cloudinary, ve a **Settings** → **Upload**
2. Encuentra tu **Cloud Name** (ejemplo: `dg3yourcloud`)
3. En la sección **Upload presets**, crea un nuevo preset:
   - Click en **Add upload preset**
   - **Preset name**: `coffeeshop_unsigned`
   - **Signing Mode**: **Unsigned** (muy importante)
   - **Folder**: Déjalo vacío o pon `coffeeshop`
   - Guarda el preset

### Paso 3: Configurar en el código

Edita el archivo `services/imageUploadService.ts` y actualiza las constantes:

```typescript
const CLOUDINARY_CLOUD_NAME = 'tu-cloud-name-aqui'; // Reemplaza con tu cloud name
const CLOUDINARY_UPLOAD_PRESET = 'coffeeshop_unsigned'; // El nombre del preset que creaste
```

## 🚀 Estructura del Módulo

```
app/(admin)/
├── _layout.tsx                 # Layout principal del módulo admin
├── index.tsx                   # Pantalla principal con menú de módulos
├── products/
│   ├── index.tsx              # Lista de productos
│   ├── create.tsx             # Crear/Editar producto
│   └── edit/
│       └── [id].tsx           # Ruta de edición (reutiliza create.tsx)
├── categories/                # [Por crear] Gestión de categorías
├── ingredients/               # [Por crear] Gestión de ingredientes
└── promotions/                # [Por crear] Gestión de promociones
```

## 🎯 Funcionalidades Implementadas

### ✅ Productos
- **Lista de productos** con búsqueda en tiempo real
- **Crear producto** con upload de imagen a Cloudinary
- **Editar producto** (carga datos existentes)
- **Eliminar producto** con confirmación
- **Filtros**: disponibilidad, búsqueda por nombre
- **Paginación**: soporte para grandes catálogos

### 📋 Pendiente de Implementar
- **Categorías CRUD**: Lista, crear, editar, eliminar categorías
- **Ingredientes CRUD**: Gestión de inventario y stock
- **Promociones CRUD**: Crear códigos, descuentos, fechas
- **Grupos de personalización**: Gestionar opciones de customización
- **Relaciones avanzadas**: 
  - Asociar productos con múltiples categorías
  - Asignar ingredientes a productos
  - Configurar grupos de personalización por producto

## 🔐 Acceso al Módulo

Para acceder al módulo de administrador desde tu app:

```typescript
// Desde cualquier pantalla
import { router } from 'expo-router';

router.push('/(admin)' as any);
```

O puedes agregar un botón en el perfil de usuario si el usuario es admin:

```typescript
{user?.role === 'admin' && (
  <TouchableOpacity onPress={() => router.push('/(admin)' as any)}>
    <Text>Panel de Administrador</Text>
  </TouchableOpacity>
)}
```

## 🎨 Diseño

El módulo sigue el mismo estilo visual de tu app:
- **Colores**: paleta brown/cream consistente
- **Tipografías**: Poppins (Bold, SemiBold, Medium, Regular)
- **Componentes**: reutiliza MainPagesHeader, MainButton, etc.
- **Layout**: SafeAreaView, ScrollView, responsive

## 📝 Notas Importantes

### Upload de Imágenes
- Las imágenes se suben a Cloudinary (servicio externo)
- Cloudinary devuelve una URL que se guarda en la base de datos
- La app NO almacena las imágenes localmente
- Límite gratuito de Cloudinary: 25GB de almacenamiento, 25GB de ancho de banda/mes

### Validaciones
- El nombre del producto es obligatorio
- El precio debe ser mayor a 0
- La imagen es obligatoria
- Descripción opcional

### Próximos Pasos
1. Implementar módulos de Categorías, Ingredientes y Promociones
2. Agregar selección de categorías en el formulario de productos
3. Implementar relaciones muchos-a-muchos (productos-categorías)
4. Agregar configuración de grupos de personalización
5. Implementar gestión de ingredientes por producto
6. Agregar autenticación y permisos de admin

## 🐛 Troubleshooting

### Error: Cannot find module 'expo-image-picker'
```powershell
npx expo install expo-image-picker
```

### Error: Image upload failed
- Verifica que tu Cloud Name y Upload Preset estén correctos
- Asegúrate de que el preset sea **Unsigned**
- Revisa la consola para ver el error específico de Cloudinary

### Error: TypeScript types
Si ves errores de tipos en `expo-image-picker`:
```powershell
npm install --save-dev @types/expo-image-picker
```

## 📱 Testing

Para probar el módulo:

1. Instala las dependencias:
```powershell
cd c:\Users\arman\Desktop\Archivos\Programacion\CoffeeApp\coffeeshop-ui
npx expo install expo-image-picker
```

2. Configura Cloudinary en `services/imageUploadService.ts`

3. Ejecuta la app:
```powershell
npm start
```

4. Navega a `/(admin)` desde tu navegación o código

5. Prueba crear un producto:
   - Selecciona imagen
   - Llena los campos
   - Guarda
   - Verifica en la lista

## 📞 Soporte

Si encuentras problemas:
1. Revisa los logs de la consola
2. Verifica que todas las dependencias estén instaladas
3. Confirma que la API esté corriendo (`http://localhost:8000`)
4. Revisa la configuración de Cloudinary
