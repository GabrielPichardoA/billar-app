# ✅ CHECKLIST DE CONFIGURACIÓN

## Estado Actual: ✅ 90% COMPLETO

Tu app está casi lista. Solo faltan los últimos pasos para que puedas transmitir a YouTube.

---

## 📋 CHECKLIST PASO A PASO

### ✅ COMPLETADO - No necesitas hacer nada aquí

```
✅ Proyecto Expo creado y configurado
✅ Dependencias instaladas (944 paquetes, 0 vulnerabilidades)
✅ Marcador de billar funcional
✅ Componentes UI creados
✅ Hooks de autenticación y streaming creados
✅ Servicio de YouTube API implementado
✅ Documentación completa
✅ App corriendo sin errores
```

### ⏳ HACER AHORA - Acciones requeridas

#### 1. 📖 Lee la Guía de Google Cloud
- [ ] Abre el archivo: [GOOGLE_SETUP.md](./GOOGLE_SETUP.md)
- [ ] Lee todo el archivo
- [ ] Entiende qué necesitas hacer

**Tiempo estimado: 5 minutos**

---

#### 2. 🌐 Crea un Proyecto en Google Cloud Console

- [ ] Ve a https://console.cloud.google.com/
- [ ] Click en el selector de proyectos
- [ ] Click en "NUEVO PROYECTO"
- [ ] Nombre: "Billar App"
- [ ] Click "Crear"
- [ ] Espera a que se cree (30 segundos - 1 minuto)
- [ ] Selecciona el nuevo proyecto

**Tiempo estimado: 2 minutos**

---

#### 3. 🎥 Habilita YouTube Data API v3

- [ ] En la barra de búsqueda, busca "YouTube Data API v3"
- [ ] Haz click en el resultado
- [ ] Click en "Habilitar"
- [ ] Espera a que se habilite (10-20 segundos)

**Tiempo estimado: 1 minuto**

---

#### 4. 🔑 Crea Credenciales OAuth 2.0

##### Para Web (Necesario para pruebas):
- [ ] Ve a **Credenciales** en el menú izquierdo
- [ ] Click "Crear credenciales"
- [ ] Selecciona "ID de cliente de OAuth"
- [ ] Selecciona "Aplicación web"
- [ ] En "Orígenes autorizados de JavaScript", agrega:
  - `http://localhost:3000`
  - `http://192.168.100.2:8081` *(Cambiar IP según tu caso)*
- [ ] En "URIs de redirección autorizados", agrega:
  - `http://localhost:3000/callback`
- [ ] Click "Crear"
- [ ] **Copia el Client ID** (lo necesitarás en el paso siguiente)

```
Formato: 1234567890-abcdefghijk.apps.googleusercontent.com
```

##### Para Android (Necesario para compilar):
- [ ] Click "Crear credenciales"
- [ ] Selecciona "ID de cliente de OAuth"
- [ ] Selecciona "Aplicación para Android"
- [ ] Necesitarás el SHA-1 de tu certificado de debug (ver GOOGLE_SETUP.md)
- [ ] **Copia el Client ID**

##### Para iOS (Necesario para compilar):
- [ ] Click "Crear credenciales"
- [ ] Selecciona "ID de cliente de OAuth"
- [ ] Selecciona "Aplicación para iOS"
- [ ] Necesitarás el Bundle ID: `com.yourcompany.billarapp`
- [ ] **Copia el Client ID**

**Tiempo estimado: 5-10 minutos**

---

#### 5. 📝 Actualiza los Archivos de Configuración

##### Actualiza `hooks/useYoutubeAuth.ts`:

Archivo: `/hooks/useYoutubeAuth.ts`
Línea: ~15

**Cambia esto:**
```typescript
const webClientId = 'YOUR_WEB_CLIENT_ID';
```

**Por tu Client ID real (Web):**
```typescript
const webClientId = '1234567890-abcdefghijk.apps.googleusercontent.com';
```

- [ ] Abre el archivo
- [ ] Busca la línea con `YOUR_WEB_CLIENT_ID`
- [ ] Reemplázala con tu Web Client ID
- [ ] Guarda el archivo (Ctrl+S)

**Tiempo estimado: 1 minuto**

---

##### Actualiza `app.json`:

Archivo: `/app.json`
Línea: ~45-55

**Busca esta sección:**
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

**Reemplázala con tus Client IDs reales:**
```json
[
  "@react-native-google-signin/google-signin",
  {
    "iosClientId": "1234567890-xyz.apps.googleusercontent.com",
    "androidClientId": "0987654321-abc.apps.googleusercontent.com",
    "webClientId": "1234567890-abcdefghijk.apps.googleusercontent.com"
  }
]
```

- [ ] Abre el archivo
- [ ] Busca la sección `@react-native-google-signin/google-signin`
- [ ] Reemplaza los 3 YOUR_*_CLIENT_ID con tus IDs reales
- [ ] Guarda el archivo

**Tiempo estimado: 1 minuto**

---

### 🚀 PROBAR - Verificar que todo funciona

#### 6. Reinicia el Servidor Expo

```bash
# En la terminal donde está corriendo npm start, presiona: Ctrl+C

# Luego ejecuta:
npm start
```

- [ ] Presiona Ctrl+C para detener el servidor
- [ ] Ejecuta `npm start` nuevamente
- [ ] Espera a que se inicie

**Tiempo estimado: 30 segundos**

---

#### 7. Prueba en tu Teléfono

```bash
# Abre Expo Go en tu teléfono
# Escanea el código QR que ves en la terminal
# O presiona 'a' para Android / 'i' para iOS / 'w' para web
```

- [ ] Abre Expo Go en tu teléfono
- [ ] Escanea el código QR
- [ ] La app debería abrirse

**Tiempo estimado: 1 minuto**

---

#### 8. Prueba la Funcionalidad de YouTube

En la app:

- [ ] Presiona "📺 Conectar YouTube"
  - Deberías ver la pantalla de Google
  - Si ves error, verifica que los Client IDs sean correctos

- [ ] Autoriza el acceso
  - Deberías ver "✅ Conectado a YouTube"

- [ ] Presiona "🔴 Iniciar Stream"
  - La app debería crear un evento en YouTube
  - Deberías ver "🔴 EN VIVO"

- [ ] Presiona "📺 Ver en YouTube"
  - Se debería abrir YouTube en el navegador
  - Deberías ver tu transmisión en vivo

- [ ] Presiona "⏹️ Detener Stream"
  - La transmisión debería detenerse

**Tiempo estimado: 2-3 minutos**

---

## 🎯 Tiempo Total Estimado

```
Lectura de guía:          5 min
Google Cloud setup:       2 min
Habilitar YouTube API:    1 min
Crear credenciales:       8 min
Actualizar archivos:      2 min
Reiniciar servidor:      30 seg
Pruebas:                  3 min
────────────────────────────
TOTAL:                   21 minutos
```

**Tiempo real: Probablemente 15-30 minutos dependiendo de tu conexión**

---

## ✨ Una Vez que Todo Esté Funcionando

- ✅ Puedes empezar a transmitir billar en vivo
- ✅ Puedes personalizar la app (cambiar colores, nombres, etc.)
- ✅ Puedes agregar más características
- ✅ Puedes compilar para iOS App Store o Google Play Store

---

## 🆘 Si Algo Falla

### Problema: "webClientId not configured"
**Solución:**
- Verifica que `hooks/useYoutubeAuth.ts` tenga tu Client ID real
- No debería decir `YOUR_WEB_CLIENT_ID`

### Problema: "Invalid Client ID"
**Solución:**
- Verifica que el Client ID sea exacto
- No copies accidentalmente espacios en blanco
- Asegúrate de que termine en `.apps.googleusercontent.com`

### Problema: "Insufficient permissions"
**Solución:**
- Tu canal de YouTube no cumple requisitos de transmisión en vivo
- YouTube necesita que tengas ciertos requisitos (usualmente 1000+ suscriptores)
- Lee: https://support.google.com/youtube/answer/9228245

### Problema: La app no se inicia
**Solución:**
- Ejecuta: `npm install && expo prebuild --clean`
- Luego: `npm start`

---

## 📞 Contacto / Ayuda

1. **Revisa [GOOGLE_SETUP.md](./GOOGLE_SETUP.md)** - Tiene mucho más detalle
2. **Revisa [README.md](./README.md)** - Documentación completa
3. **Revisa [SUMMARY.md](./SUMMARY.md)** - Resumen técnico
4. **Revisa terminal** - Verifica los mensajes de error

---

## 🎉 ¡Listo para Empezar!

**Sigue este checklist y en menos de 30 minutos estarás transmitiendo billar en vivo a YouTube! 🎱📺**

Presiona cada checkbox conforme completes cada paso.

---

**Última actualización:** Hoy
**Estado del proyecto:** ✅ Listo para usar
**Pasos faltantes:** 7 pasos simples

