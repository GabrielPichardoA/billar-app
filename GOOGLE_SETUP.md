# 🔐 Configuración de Google Cloud para YouTube Streaming

Tu app está lista para transmitir a YouTube en vivo, pero necesitas completar la configuración de credenciales de Google. Aquí está el paso a paso:

## Paso 1: Crear un Proyecto en Google Cloud Console

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Click en el proyecto selector (arriba a la izquierda)
3. Click en "NUEVO PROYECTO"
4. Nombre: `Billar App`
5. Click "Crear"
6. Espera a que se cree (puede tardar unos segundos)
7. Selecciona el nuevo proyecto

## Paso 2: Habilitar APIs Necesarias

1. En la barra de búsqueda, busca `YouTube Data API v3`
2. Selecciona la opción y haz click en "Habilitar"
3. Espera a que se habilite
4. Vuelve a la barra de búsqueda y busca `Google+ API`
5. Habilítala también

## Paso 3: Crear Credenciales OAuth 2.0

1. En el menú izquierdo, ve a **Credenciales**
2. Click en "Crear credenciales" arriba
3. Selecciona "ID de cliente de OAuth"
4. Selecciona "Aplicación para Android" o "Aplicación para iOS" según lo que necesites

### Para Android:
1. Necesitarás el certificado de huella SHA-1
   - Si tienes el Android SDK instalado, ejecuta:
   ```bash
   keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android
   ```
   - Copia el valor de `SHA1`
2. También necesitarás el nombre del paquete: `com.yourcompany.billarapp`
3. Crea la credencial y copia el Client ID

### Para iOS:
1. Necesitarás el Bundle ID
2. Usualmente es: `com.yourcompany.billarapp`
3. Crea la credencial y copia el Client ID

### Para Web:
1. Selecciona "Aplicación web"
2. En "Orígenes autorizados de JavaScript", agrega:
   - `http://localhost:3000`
   - `http://192.168.100.2:8081` (ajusta el IP según sea necesario)
3. En "URIs de redirección autorizados", agrega:
   - `http://localhost:3000/callback`
4. Click "Crear"
5. Copia el Client ID

## Paso 4: Actualizar la Configuración

### En `app.json`:

Actualiza los valores de Client IDs que obtuviste:

```json
[
  "@react-native-google-signin/google-signin",
  {
    "iosClientId": "YOUR_IOS_CLIENT_ID.apps.googleusercontent.com",
    "androidClientId": "YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com",
    "webClientId": "YOUR_WEB_CLIENT_ID.apps.googleusercontent.com"
  }
]
```

### En `hooks/useYoutubeAuth.ts`:

Busca la línea:
```typescript
const webClientId = 'YOUR_WEB_CLIENT_ID';
```

Y reemplázala con tu Web Client ID real.

## Paso 5: Permisos de YouTube

Para que la app pueda crear y controlar transmisiones en vivo, necesitas:

1. Tu cuenta de Google debe tener YouTube habilitado
2. Tu canal de YouTube debe cumplir con los requisitos de transmisión en vivo (usualmente necesitas 1000 suscriptores o cumplir otros requisitos)
3. Las credenciales deben tener el scope: `https://www.googleapis.com/auth/youtube.force-ssl`

## Paso 6: Pruebas

1. Reinicia el servidor Expo
2. En la app, haz click en "📺 Conectar YouTube"
3. Deberías ver la pantalla de inicio de sesión de Google
4. Después de autenticarte, verás "✅ Conectado a YouTube"
5. Ahora puedes hacer click en "🔴 Iniciar Stream"

## 🐛 Solución de Problemas

### "Error de autenticación: Invalid webClientId"
- Verifica que el webClientId en `useYoutubeAuth.ts` sea correcto
- Asegúrate de que esté completo: `XXXX.apps.googleusercontent.com`

### "Error de stream: Insufficient permissions"
- Tu cuenta de YouTube no tiene permisos para transmisiones en vivo
- Verifica que tu canal cumpla con los requisitos de YouTube Live
- Algunos canales nuevos tienen restricciones

### "Error de stream: quotaExceeded"
- Has excedido tu cuota de API
- Puedes aumentar la cuota en Google Cloud Console > APIs > YouTube Data API v3

### La app no se conecta a Google
- Asegúrate de que el webClientId sea correcto
- Intenta limpiar la caché: `expo prebuild --clean`
- Reinicia el servidor Expo

## 📱 Configuración Alternativa

Si prefieres solo probar en Android sin compilar:

1. Obtén el SHA-1 de tu debug keystore (ver arriba)
2. Crea la credencial de Android
3. En el archivo `android/app/build.gradle`, agrega:
```gradle
signingConfigs {
    debug {
        keyAlias 'androiddebugkey'
        keyPassword 'android'
        storeFile file('/Users/yourname/.android/debug.keystore')
        storePassword 'android'
    }
}
```

## 🚀 Siguiente Paso

Una vez configurado todo, tu app puede:

✅ Autenticarse con Google  
✅ Crear transmisiones en vivo de YouTube  
✅ Iniciar y detener transmisiones  
✅ Rastrear puntuaciones de billar en tiempo real  
✅ Ver la transmisión directamente desde la app  

¡Ahora solo necesitas presionar "🔴 Iniciar Stream" y empezar a transmitir!
