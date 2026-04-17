# 🚀 CONFIGURACIÓN FINAL - GOOGLE SIGN-IN

Tu app está lista. Solo necesitas configurar Google Cloud para que funcione el login con YouTube.

## 📋 PASOS A SEGUIR

### 1️⃣ Obtener tus credenciales de Google Cloud

1. Ve a: https://console.cloud.google.com/
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita "YouTube Data API v3"
4. En **Credenciales**, crea un "ID de cliente de OAuth 2.0" para "Aplicación web"
5. Copia el **Web Client ID** (formato: `XXXXX.apps.googleusercontent.com`)

### 2️⃣ Actualizar tu configuración local

**En el archivo: `hooks/useYoutubeAuth.ts` (línea ~5)**

```typescript
// CAMBIAR ESTO:
const WEB_CLIENT_ID = 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com';

// POR ESTO (con tu ID real):
const WEB_CLIENT_ID = '123456789-abcdefgh.apps.googleusercontent.com';
```

### 3️⃣ Actualizar app.json (opcional pero recomendado)

En `app.json`, agrega o actualiza esto dentro de `expo.plugins`:

```json
[
  "@react-native-google-signin/google-signin",
  {
    "webClientId": "TU_WEB_CLIENT_ID.apps.googleusercontent.com"
  }
]
```

## 🎮 ¿CÓMO FUNCIONA AHORA?

1. **Presionas "📺 Conectar YouTube"**
   - Se abre la ventana de login de Google
   - Ingresas tu Gmail

2. **Se guarda tu sesión**
   - Tu token se almacena localmente
   - Verás "✅ Conectado a YouTube"

3. **Ingresas título y presionas "🔴 Ir en Vivo"**
   - Automáticamente se crea un evento en YouTube
   - Se inicia la transmisión en vivo
   - Aparece el link a tu transmisión

4. **Compartes la pantalla**
   - Presionas "📺 Ver en YouTube" para abrir en navegador
   - O compartes el link directamente

5. **Terminas presionando "⏹️ Detener"**
   - Se guarda tu video en YouTube
   - Puedes verlo después

## ⚙️ VARIABLES DE ENTORNO (Alternativa)

Si prefieres no hardcodear el cliente ID, crea un archivo `.env`:

```
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=123456789-abcdefgh.apps.googleusercontent.com
```

Luego en `hooks/useYoutubeAuth.ts`:

```typescript
const WEB_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || '';
```

## 🔑 API KEY (Para producción)

⚠️ **NOTA**: Para producción completa, necesitarás también una API Key de YouTube:

1. En Google Cloud Console → Credenciales
2. Crea una "Clave de API"
3. Reemplaza `YOUR_API_KEY` en `services/youtubeService.ts`

Pero para desarrollo, con el Web Client ID es suficiente.

## 📱 PRUEBA EN TU TELÉFONO

```bash
npm start

# Abre Expo Go y escanea el QR
# O presiona 'w' para web
```

## 🎯 FLUJO VISUAL

```
┌─ Abre App ─┐
│            ↓
│   Ve botón "📺 Conectar"
│            ↓
│   Presiona y se abre Google login
│            ↓
│   Autoriza acceso a YouTube
│            ↓
│   ✅ Conectado
│            ↓
│   Ingresa título y presiona "🔴 Ir en Vivo"
│            ↓
│   ¡TRANSMITIENDO EN YOUTUBE!
│            ↓
│   Juega y los cambios se ven en vivo
│            ↓
│   Presiona "⏹️ Detener"
│            ↓
│   Video guardado en tu canal
└────────────┘
```

## 🆘 TROUBLESHOOTING

### "Error: webClientId not configured"
→ Actualiza `hooks/useYoutubeAuth.ts` con tu ID real

### "Error: Insufficient permissions"
→ Tu canal no tiene permisos para YouTube Live (necesita cumplir requisitos)

### "Network error" al login
→ Verifica tu conexión a internet

### La app se congela
→ Reinicia con `npm start`

## ✅ VERIFICACIÓN

Para verificar que todo funciona:

1. ✅ Ves el botón "📺 Conectar YouTube"
2. ✅ Al presionarlo, se abre Google
3. ✅ Después del login, ves "✅ Conectado"
4. ✅ Puedes ingresar un título
5. ✅ El botón "🔴 Ir en Vivo" está habilitado
6. ✅ Los scores se actualizan al presionar botones

## 🎉 ¡LISTO!

Tu app completa para streaming de billar en vivo está funcionando.

Todo sucede:
- ✅ Automáticamente al presionar botones
- ✅ En tiempo real en YouTube
- ✅ Desde tu teléfono

Diviértete! 🎱📺
