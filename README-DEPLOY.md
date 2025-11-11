# 🚀 RAMA DEPLOY - COFFEEAPP UI

Esta rama contiene la configuración para builds de producción con Expo.

## 📦 Archivos de configuración:

- `eas.json` - Configuración Expo Application Services
- `app.json` - Configuración de la app

## 🔄 Workflow de deploy:

1. Hacer cambios en `develop`
2. Merge a `deploy`: `git merge develop`
3. Push: `git push origin deploy`
4. Build: `eas build --platform android --profile production`

## ⚠️ IMPORTANTE:

- Actualizar `EXPO_PUBLIC_API_URL` en `eas.json` con la URL de Railway
- NO hacer commits directos en `deploy`
- Siempre mergear desde `develop`
