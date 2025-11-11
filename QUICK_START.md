# 🚀 Guía de Inicio Rápido - Módulo Admin

## Paso 1: Instalar Dependencias ⚙️

Abre PowerShell en el directorio del proyecto:

```powershell
cd c:\Users\arman\Desktop\Archivos\Programacion\CoffeeApp\coffeeshop-ui
```

La dependencia ya fue instalada automáticamente, pero si necesitas reinstalar:

```powershell
npx expo install expo-image-picker
```

## Paso 2: Configurar Cloudinary ☁️

### 2.1 Crear Cuenta (5 minutos)

1. Ve a: https://cloudinary.com/users/register_free
2. Regístrate con tu email
3. Verifica tu email
4. Accede al dashboard

### 2.2 Configurar Upload Preset (2 minutos)

1. En el dashboard, ve a: **Settings** (⚙️) → **Upload** (pestaña)
2. Scroll down hasta **Upload presets**
3. Click en **Add upload preset**
4. Configura:
   - **Preset name**: `coffeeshop_unsigned`
   - **Signing Mode**: ⚠️ **Unsigned** (MUY IMPORTANTE)
   - **Folder**: déjalo vacío o pon `coffeeshop`
5. Click en **Save**

### 2.3 Obtener Cloud Name (1 minuto)

1. En el dashboard principal, copia tu **Cloud name** (ejemplo: `dg3yourcloud`)

### 2.4 Actualizar Código (1 minuto)

Edita: `services/imageUploadService.ts`

Busca las líneas 6-7:
```typescript
const CLOUDINARY_CLOUD_NAME = 'dg3your cloud'; // Replace with your cloud name
const CLOUDINARY_UPLOAD_PRESET = 'coffeeshop_unsigned';
```

Reemplaza con tu Cloud Name:
```typescript
const CLOUDINARY_CLOUD_NAME = 'tu-cloud-name-aqui'; // ← PEGA TU CLOUD NAME
const CLOUDINARY_UPLOAD_PRESET = 'coffeeshop_unsigned';
```

## Paso 3: Iniciar la App 🎯

### 3.1 Asegúrate que el backend esté corriendo

```powershell
# Terminal 1 - Backend API
cd c:\Users\arman\Desktop\Archivos\Programacion\CoffeeApp\coffeeshop-api
docker-compose up
```

### 3.2 Inicia la app mobile

```powershell
# Terminal 2 - Frontend UI
cd c:\Users\arman\Desktop\Archivos\Programacion\CoffeeApp\coffeeshop-ui
npm start
```

## Paso 4: Probar el Módulo Admin 🧪

### 4.1 Acceder al Módulo

Hay dos formas:

**Opción A - Agregar botón temporal en Profile:**

Edita `app/(mainpages)/profile.tsx` y agrega:

```typescript
<TouchableOpacity
  onPress={() => router.push('/(admin)' as any)}
  className="bg-brown-600 rounded-2xl py-4 mb-4"
>
  <Text className="text-white font-poppinsBold text-center">
    🔧 Panel de Administrador
  </Text>
</TouchableOpacity>
```

**Opción B - Navegar directamente desde código:**

En cualquier componente:
```typescript
import { router } from 'expo-router';
router.push('/(admin)' as any);
```

### 4.2 Crear un Producto de Prueba

1. **Abre el módulo admin** (usa una de las opciones anteriores)
2. **Click en "Productos"**
3. **Click en "Crear Nuevo Producto"**
4. **Llena el formulario**:
   - Selecciona una imagen (toca el cuadro grande)
   - Nombre: "Café Americano Test"
   - Descripción: "Un delicioso café americano de prueba"
   - Precio: "45.00"
   - Disponible: ON (verde)
5. **Click en "Crear Producto"**
6. **Espera** a que la imagen se suba (verás "Subiendo imagen...")
7. **¡Éxito!** Verás un mensaje verde y el producto en la lista

### 4.3 Editar el Producto

1. En la lista, click en **"Editar"** del producto que creaste
2. Cambia el precio a "50.00"
3. Click en "Actualizar Producto"
4. ¡El producto se actualizó!

### 4.4 Eliminar el Producto

1. En la lista, click en **"Eliminar"**
2. Confirma la eliminación
3. El producto desaparece de la lista

## Paso 5: Verificar en la Base de Datos 🗄️

### Ver productos en la API:

Abre en tu navegador:
```
http://localhost:8000/products
```

Deberías ver el JSON con tu producto creado.

### Ver la imagen en Cloudinary:

1. Ve a tu dashboard de Cloudinary
2. Click en **Media Library**
3. Busca la carpeta `products/` o `coffeeshop/`
4. ¡Ahí está tu imagen!

## 🎉 ¡Listo!

Ya tienes el módulo de administrador funcionando. Ahora puedes:

✅ Crear productos con imágenes reales
✅ Editar información de productos
✅ Eliminar productos
✅ Buscar productos
✅ Ver estado de disponibilidad

## 🐛 Troubleshooting

### "Cannot find module 'expo-image-picker'"
```powershell
cd c:\Users\arman\Desktop\Archivos\Programacion\CoffeeApp\coffeeshop-ui
npx expo install expo-image-picker
```

### "Image upload failed"
- ✅ Verifica que tu Cloud Name esté correcto
- ✅ Verifica que el preset sea "coffeeshop_unsigned"
- ✅ Verifica que el preset sea **Unsigned** (no signed)
- ✅ Revisa la consola para ver el error específico

### "Network request failed"
- ✅ Asegúrate que el backend esté corriendo en `http://localhost:8000`
- ✅ Verifica que `EXPO_PUBLIC_API_URL` apunte a la URL correcta

### La imagen no se muestra
- ✅ Verifica que la URL de Cloudinary sea correcta
- ✅ Revisa que la imagen se haya subido exitosamente
- ✅ Intenta abrir la URL directamente en el navegador

## 📱 Próximos Pasos

1. **Implementa Categorías**: Similar a productos
2. **Implementa Ingredientes**: Con gestión de stock
3. **Implementa Promociones**: Con códigos y descuentos
4. **Agrega autenticación de admin**: Para proteger el módulo

## 📚 Documentación

- **Documentación completa**: `ADMIN_MODULE_README.md`
- **Resumen de implementación**: `IMPLEMENTACION_RESUMEN.md`
- **Cloudinary Docs**: https://cloudinary.com/documentation

---

**¿Necesitas ayuda?** Revisa los archivos de documentación o los logs de la consola.
