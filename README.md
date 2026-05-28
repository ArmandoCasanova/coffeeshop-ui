# Coffee App UI - End-to-End Testing

## Integrantes del equipo
- Kelly Merali Rodriguez Reyna
- Armando Casanova Lemus
- Daniel Adrian Roque Cortes
- Diego Soria Magos
- Cesar Figueroa Merino

## Herramienta utilizada
- **Maestro**: Se utilizó Maestro para las pruebas End-to-End (E2E), permitiendo automatizar de forma declarativa las interacciones clave de los usuarios con la aplicación móvil nativa.

## Instrucciones de instalación y ejecución del proyecto

### Requisitos previos
- [Node.js](https://nodejs.org/) (versión LTS recomendada)
- npm o yarn
- Aplicación Expo Go en dispositivo físico o un simulador/emulador (Android Studio / Xcode)
- [Maestro CLI](https://maestro.mobile.dev/) instalado para correr las pruebas (`curl -Ls "https://get.maestro.mobile.dev" | bash`)

### Instalación
1. Clona el repositorio e ingresa a la carpeta del proyecto.
2. Instala las dependencias necesarias de React Native y Expo:
   ```bash
   npm install
   ```

### Ejecución de la aplicación
1. Inicia el servidor de desarrollo de Expo:
   ```bash
   npx expo start
   ```
2. En la terminal presiona:
   - `a` para abrir la app en el emulador de Android.
   - `i` para abrir la app en el simulador de iOS.
   - O escanea el código QR utilizando la aplicación **Expo Go** desde tu teléfono físico.

### Ejecución de las pruebas (Maestro)
Asegúrate de que la aplicación esté abierta y corriendo en el emulador o dispositivo físico antes de iniciar las pruebas. Puedes correr cada prueba desde la raíz del proyecto indicando la ruta del archivo `.yaml`:
```bash
maestro test __tests__/<nombre_del_flujo>.yaml
```

---

## Descripción de los 6 flujos automatizados

Hemos diseñado 6 flujos de prueba principales que validan desde la creación de cuentas hasta la compra y gestión del inventario:

1. **Registro de Usuario (`signup_flow.yaml`)**
   - Automatiza el proceso de registro de un cliente nuevo. Completa el formulario de datos personales y credenciales, enviando la petición y validando la inserción del código OTP (One Time Password) para activar la cuenta.

2. **Recuperación de Contraseña (`password_reset_flow.yaml`)**
   - Simula el caso donde el usuario olvida su contraseña. Navega a la pantalla de recuperación, ingresa su correo para solicitar un código, verifica el código recibido y finalmente establece y confirma su nueva contraseña.

3. **Compra en Efectivo / QR (`add_product_to_cart_flow.yaml`)**
   - *(Requiere inicio de sesión automático).* El usuario interactúa con la pantalla principal (Home), busca y selecciona una bebida, configura sus preferencias de personalización y lo agrega al carrito. Posteriormente va al checkout, elige pagar en caja y verifica que se genere correctamente su código QR.

4. **Pago en Línea con Tarjeta (`pay_with_card_flow.yaml`)**
   - *(Genera su propia orden pendiente automáticamente).* El cliente navega a la sección de sus órdenes y abre una orden pendiente de pago en línea. Interactúa con el Payment Sheet de Stripe, ingresa de manera exitosa los datos de una tarjeta de crédito, confirma la transacción y verifica que la tarjeta quede registrada para pagos futuros.

5. **Creación de Productos (Admin) (`add_new_product.yaml`)**
   - Automatiza el proceso de los dueños o administradores de la cafetería. Inicia sesión con la cuenta de administrador, navega al catálogo, completa el formulario con el nombre, precio, descripción e imagen del producto, y finalmente lo publica en el menú de la aplicación.

6. **Edición y Eliminación de Productos (Admin) (`edit_product_flow.yaml` / `delete_product_flow.yaml`)**
   - *(Se apoya en la creación previa del producto).* El administrador busca el producto recién creado en la lista del menú, edita sus datos (actualiza el título o el precio) y verifica que los cambios se guarden. Posteriormente, interactúa con el botón de eliminar, confirma la acción destructiva en el cuadro de diálogo (Alert) y valida que el elemento desaparezca de la lista del catálogo.