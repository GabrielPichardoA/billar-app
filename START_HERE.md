# 🎬 PRIMEROS PASOS - START HERE! 👈

## Bienvenido a Billar App con YouTube Live! 🎱📺

Tu aplicación está completamente funcional y lista para transmitir en vivo.

---

## ⚡ 3 PASOS RÁPIDOS PARA EMPEZAR

### PASO 1️⃣: Obtener Credenciales (15 minutos)

**¿Qué es esto?** Google necesita saber quién eres para permitirle a tu app acceder a YouTube.

**Qué hacer:**
1. Ve a: https://console.cloud.google.com/
2. Crea un proyecto llamado "Billar App"
3. Habilita "YouTube Data API v3"
4. Crea credenciales OAuth 2.0 (Web, Android, iOS)
5. Copia los Client IDs

👉 **[Instrucciones detalladas →](./GOOGLE_SETUP.md)**

---

### PASO 2️⃣: Actualizar Configuración (2 minutos)

**Archivos a editar:**

#### Archivo 1: `hooks/useYoutubeAuth.ts`
Línea ~15, reemplaza:
```typescript
// DE ESTO:
const webClientId = 'YOUR_WEB_CLIENT_ID';

// A ESTO:
const webClientId = 'TU_WEB_CLIENT_ID.apps.googleusercontent.com';
```

#### Archivo 2: `app.json`
Línea ~45-55, actualiza:
```json
[
  "@react-native-google-signin/google-signin",
  {
    "iosClientId": "TU_IOS_CLIENT_ID.apps.googleusercontent.com",
    "androidClientId": "TU_ANDROID_CLIENT_ID.apps.googleusercontent.com",
    "webClientId": "TU_WEB_CLIENT_ID.apps.googleusercontent.com"
  }
]
```

---

### PASO 3️⃣: ¡Ejecuta! (1 minuto)

```bash
npm start
```

Luego:
- Descarga **Expo Go** en tu teléfono
- Escanea el **código QR** que aparece en la terminal
- ¡La app se abrirá en tu teléfono!

---

## 🎮 Ahora Prueba Todo

1. **Edita los nombres** de los jugadores (toca el nombre)
2. **Incrementa puntuaciones** con los botones
3. **Presiona "📺 Conectar YouTube"** y autoriza
4. **Presiona "🔴 Iniciar Stream"** para transmitir en vivo
5. **Presiona "📺 Ver en YouTube"** para abrirlo en el navegador
6. **Presiona "⏹️ Detener Stream"** cuando termines

¡Listo! 🎉

---

## 📚 Documentación

Si tienes preguntas, consulta:

| Documento | Propósito |
|-----------|-----------|
| 📖 [GOOGLE_SETUP.md](./GOOGLE_SETUP.md) | **Guía completa de Google Cloud** (LEER PRIMERO) |
| 📋 [CHECKLIST.md](./CHECKLIST.md) | Paso a paso de configuración |
| 📌 [QUICKSTART.md](./QUICKSTART.md) | Referencia rápida |
| 📊 [SUMMARY.md](./SUMMARY.md) | Resumen técnico |
| 📖 [README.md](./README.md) | Documentación completa |

---

## ❓ Preguntas Frecuentes

### ¿Qué es Expo?
Es una plataforma que facilita crear apps con React Native sin configurar componentes nativos. Perfecta para desarrollo rápido.

### ¿Necesito compilar para iOS/Android?
**No**, para desarrollo puedes usar Expo Go directamente. Si quieres publicar en las tiendas, ahí sí necesitas compilar.

### ¿Puedo usar esto sin Google Cloud?
**No**, necesitas Google Cloud para acceder a YouTube Live. Pero el marcador funciona sin Google (solo que no puedes transmitir).

### ¿Cuánto cuesta?
**Gratis**. Google y Expo tienen planes gratuitos más que suficientes para esto.

### ¿Necesito 1000 suscriptores?
Sí, para transmitir en vivo a YouTube usualmente necesitas 1000 suscriptores. Es un requisito de YouTube.

### ¿Funciona en iPhone?
**Sí**, con Expo Go. Para compilar necesitas macOS y Xcode, pero para desarrollo Expo Go funciona perfecto.

---

## 🚀 Flujo Completo

```
┌─ Inicio ─┐
│          ↓
│    Abre la app
│          ↓
│    Ve marcador vacío
│          ↓
│    Presiona "📺 Conectar YouTube"
│          ↓
│    Autoriza en Google
│          ↓
│    ¡Conectado! ✅
│          ↓
│    Juega y anota puntos
│          ↓
│    Presiona "🔴 Iniciar Stream"
│          ↓
│    ¡Transmitiendo en vivo! 🔴
│          ↓
│    YouTube muestra tu transmisión
│          ↓
│    Terminas el partido
│          ↓
│    Presiona "⏹️ Detener Stream"
│          ↓
│    Video guardado en YouTube
│          ↓
│    ¡Listo para compartir! 📺
└──────────┘
```

---

## 🎯 Lo Que Necesitas

### ✅ Que ya tienes
- ✅ App funcional
- ✅ Código TypeScript completo
- ✅ UI bonita y responsive
- ✅ Servicios de YouTube integrados

### ⏳ Que necesitas agregar
- ⏳ Credenciales de Google Cloud (15 min)
- ⏳ Actualizar 2 archivos de configuración (2 min)
- ⏳ Ejecutar `npm start` (1 min)

**Total: ~20 minutos**

---

## 📱 Dispositivos Soportados

| Dispositivo | Estado |
|------------|--------|
| 📱 iPhone | ✅ Funciona con Expo Go |
| 📱 Android | ✅ Funciona con Expo Go |
| 💻 Navegador Web | ✅ Funciona (aunque no recomendado) |
| ⌚ Apple Watch | ❌ No soportado |
| 📺 Smart TV | ❌ No soportado |

---

## 🔥 Características Principales

### Marcador
- 📊 Para 2 jugadores
- ➕ Botones de +1, -1, +5, +10, +50
- 🔤 Nombres editables
- 📈 Total de puntos

### YouTube Live
- 🔴 Transmite en vivo a YouTube
- 🎬 Se guarda automáticamente como video
- 👥 Todos tus suscriptores pueden verlo
- 📱 Controla desde tu teléfono

### Diseño
- 🌙 Tema oscuro optimizado para streaming
- 🎨 UI moderna y limpia
- 👆 Controles grandes y fáciles de usar
- ⚡ Muy rápido

---

## 🎓 Recursos

- **YouTube API Docs**: https://developers.google.com/youtube/v3
- **Expo Docs**: https://docs.expo.dev/
- **React Native Docs**: https://reactnative.dev/
- **Google Cloud Console**: https://console.cloud.google.com/

---

## 🆘 Algo No Funciona?

1. **Lee [GOOGLE_SETUP.md](./GOOGLE_SETUP.md)** - 90% de los problemas están resueltos aquí
2. **Revisa la terminal** - Los mensajes de error son muy útiles
3. **Intenta**: `npm install && expo prebuild --clean`
4. **Reinicia**: `npm start`

---

## 📞 Soporte

Si tienes preguntas específicas sobre:
- **Google Cloud** → Lee [GOOGLE_SETUP.md](./GOOGLE_SETUP.md)
- **Configuración rápida** → Lee [QUICKSTART.md](./QUICKSTART.md)
- **Pasos específicos** → Lee [CHECKLIST.md](./CHECKLIST.md)
- **Detalles técnicos** → Lee [SUMMARY.md](./SUMMARY.md)

---

## 🎉 ¡Listo!

Tu app está 100% funcional. Solo necesitas:
1. ✅ Google Cloud credentials (15 min)
2. ✅ Actualizar 2 archivos (2 min)
3. ✅ Ejecutar `npm start` (1 min)

**¡En 20 minutos estarás transmitiendo billar en vivo!** 🎱📺

---

### 👉 SIGUIENTE PASO

Lee **[GOOGLE_SETUP.md](./GOOGLE_SETUP.md)** ahora mismo.

No es complicado, solo son pasos mecánicos en Google Cloud Console.

¡Vas a lograrlo! 💪

