# 🎱 Billar App - Live YouTube Streaming

Una aplicación React Native con Expo para transmitir partidas de billar en vivo a YouTube.

## ✨ Características

- 📊 **Marcador en tiempo real** - Seguimiento automático de puntuaciones de 2 jugadores
- 🎮 **Controles intuitivos** - Botones para +1, -1, +5, +10, +50 puntos
- 📝 **Nombres editables** - Personaliza los nombres de los jugadores
- 📺 **Integración YouTube Live** - Crea y controla transmisiones en vivo directamente desde la app
- 🔐 **Autenticación Google** - Acceso seguro a tu cuenta de YouTube
- 📱 **Multiplataforma** - iOS y Android (mediante Expo)
- 🌙 **Tema oscuro** - Optimizado para uso en vivo

## 🚀 Inicio Rápido

### Requisitos Previos

- Node.js 18+
- npm o yarn
- Expo CLI (`npm install -g expo-cli`)
- Una cuenta de Google con YouTube habilitado

### Instalación

```bash
# Clonar o descargar el proyecto
cd billar-app

# Instalar dependencias
npm install

# Iniciar servidor Expo
npm start
```

### Ejecutar en tu dispositivo

1. **Con Expo Go (Recomendado para desarrollo)**:
   - Descarga la app "Expo Go" en tu teléfono (iOS App Store o Google Play)
   - En la terminal, presiona `w` para abrir en web o `i`/`a` para iOS/Android
   - Escanea el código QR con tu teléfono

2. **Con emulador**:
   - iOS: Asegúrate de tener Xcode instalado
   - Android: Asegúrate de tener Android Studio instalado
   - En terminal: `expo start` y presiona `i` o `a`

## ⚙️ Configuración de Google Cloud

**IMPORTANTE**: Antes de usar la función de YouTube Live, debes configurar las credenciales de Google.

Lee la guía completa: [GOOGLE_SETUP.md](./GOOGLE_SETUP.md)

Pasos rápidos:
1. Crea un proyecto en [Google Cloud Console](https://console.cloud.google.com/)
2. Habilita YouTube Data API v3
3. Crea credenciales OAuth 2.0 (Android, iOS, Web)
4. Actualiza `app.json` y `hooks/useYoutubeAuth.ts` con tus Client IDs

## 📚 Estructura del Proyecto

```
billar-app/
├── app/                      # Rutas de la app (Expo Router)
│   ├── _layout.tsx          # Layout principal
│   └── index.tsx            # Pantalla inicial
├── screens/
│   └── BillarScoreboard.tsx  # Componente principal del marcador
├── hooks/
│   ├── useYoutubeAuth.ts    # Hook para autenticación Google
│   └── useStream.ts         # Hook para control de transmisión
├── services/
│   └── youtubeService.ts    # Servicio de YouTube API
├── constants/
│   └── theme.ts             # Colores y temas
├── app.json                 # Configuración de Expo
└── package.json             # Dependencias
```

## 🎮 Cómo Usar

### En la Pantalla Principal

1. **Conectar YouTube**: Presiona "📺 Conectar YouTube"
   - Se abrirá la pantalla de inicio de sesión de Google
   - Autoriza a la app acceso a YouTube

2. **Editar Nombres**: Toca el nombre de un jugador para editarlo

3. **Actualizar Puntuaciones**:
   - Botones `-1` y `+1` para cambios pequeños
   - Botones `+5`, `+10`, `+50` para cambios rápidos

4. **Iniciar Transmisión**: Presiona "🔴 Iniciar Stream"
   - La app creará un evento en vivo en YouTube
   - Tu transmisión estará disponible en tu canal de YouTube

5. **Ver en YouTube**: Presiona "📺 Ver en YouTube" para abrir la transmisión en el navegador

6. **Detener Transmisión**: Presiona "⏹️ Detener Stream" cuando termines

## 🛠️ Desarrollo

### Scripts disponibles

```bash
npm start          # Inicia el servidor Expo en modo interactivo
npm run build      # Compila para producción
npm run prebuild   # Prepara archivos nativos
npm run test       # Ejecuta pruebas (si las hay)
```

### Tecnologías Utilizadas

- **React Native** - Framework para aplicaciones móviles
- **Expo** - Plataforma administrada para React Native
- **TypeScript** - Type-safe JavaScript
- **Expo Router** - Enrutamiento basado en archivos
- **@react-native-google-signin** - Autenticación Google
- **@react-native-async-storage** - Persistencia local
- **YouTube Data API v3** - Control de transmisiones en vivo

### Puntos Clave del Código

#### Autenticación (useYoutubeAuth.ts)
```typescript
const { login, logout, isLoggedIn, isLoading } = useYoutubeAuth();

// En componente
<TouchableOpacity onPress={login}>
  <Text>Conectar YouTube</Text>
</TouchableOpacity>
```

#### Control de Transmisión (useStream.ts)
```typescript
const { 
  startStream, 
  stopStream, 
  openStream,
  isStreaming, 
  broadcastId 
} = useStream();

// Iniciar transmisión
await startStream('Mi Transmisión de Billar');

// Abrir en YouTube
openStream(broadcastId);
```

## 🐛 Solución de Problemas

### La app no se inicia
```bash
# Limpia node_modules y reinstala
rm -rf node_modules package-lock.json
npm install

# Limpia caché de Expo
expo prebuild --clean
```

### Error "webClientId not configured"
- Asegúrate de actualizar `hooks/useYoutubeAuth.ts` con tu Client ID real
- Verifica que `app.json` tenga la configuración correcta

### No puedo transmitir a YouTube
- Tu canal debe cumplir requisitos de YouTube Live (usualmente 1000+ suscriptores)
- Verifica que las credenciales tengan permisos de YouTube
- Lee [GOOGLE_SETUP.md](./GOOGLE_SETUP.md) para más detalles

### La app se congela al conectar Google
- Verifica tu conexión a internet
- Intenta cerrar la app e intentar de nuevo
- Limpia el caché: `expo prebuild --clean`

## 📦 Construcción para Producción

### iOS
```bash
# Requiere macOS y Xcode
eas build --platform ios
```

### Android
```bash
eas build --platform android
```

Necesitarás configurar EAS CLI. Ver: https://docs.expo.dev/eas/

## 📄 Licencia

Este proyecto es código abierto. Úsalo libremente.

## 💡 Próximas Características

- [ ] Grabación automática de transmisiones
- [ ] Historial de partidas
- [ ] Estadísticas de jugadores
- [ ] Múltiples modos de juego
- [ ] Chat en vivo integrado
- [ ] Análisis de retransmisión

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu característica
3. Haz commit de tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📞 Soporte

Si tienes problemas:
1. Verifica [GOOGLE_SETUP.md](./GOOGLE_SETUP.md)
2. Revisa los mensajes de error en la terminal
3. Consulta la documentación de Expo: https://docs.expo.dev/
4. Consulta la documentación de YouTube API: https://developers.google.com/youtube/v3

---

**¡Hecho con ❤️ para streamers de billar!** 🎱📺

## 🚀 Instalación Rápida

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor Expo
npm start

# Para iOS (requiere macOS)
npm run ios

# Para Android
npm run android

# Para Web
npm run web
```

## 📁 Estructura del Proyecto

```
billar-app/
├── app/
│   ├── _layout.tsx       # Layout raíz
│   ├── index.tsx         # Pantalla principal
│   └── modal.tsx         # Modal
├── screens/
│   └── BillarScoreboard.tsx   # Componente principal
├── hooks/
│   ├── useYoutubeAuth.ts      # Hook de autenticación
│   └── useStream.ts           # Hook de streaming
├── components/           # Componentes reutilizables
├── assets/              # Imágenes e íconos
├── constants/           # Constantes
├── app.json             # Configuración Expo
└── package.json         # Dependencias
```

## 💡 Cómo Usar

1. **Ejecuta la app:**
   ```bash
   npm start
   ```

2. **Abre en tu dispositivo:**
   - Escanea el código QR con la app Expo Go
   - O abre en un emulador

3. **Usa el tablero:**
   - Haz clic en los nombres para editarlos
   - Usa los botones para actualizar la puntuación
   - Presiona "Iniciar Stream" para transmitir

## 🎯 Componentes Principales

### BillarScoreboard.tsx
El componente principal con:
- Tablero de puntuación para 2 jugadores
- Edición de nombres en tiempo real
- Botones de incremento (+1, -1, +5, +10, +50)
- Control de streaming
- Contador de puntos totales

## 📱 Instalación en Dispositivo

### iOS
```bash
npm run ios
```

### Android
```bash
npm run android
```

## 🧪 Testing

Para probar con Expo Go:

```bash
# 1. Instalar Expo Go en tu dispositivo
# iOS: App Store
# Android: Google Play

# 2. Ejecutar el servidor
npm start

# 3. Escanear código QR con Expo Go
```

## 📚 Documentación Útil

- [Expo Docs](https://docs.expo.dev/)
- [React Native](https://reactnative.dev/)
- [Expo Router](https://expo.github.io/router/)

## 🚀 Próximas Mejoras

- [ ] Integración real de YouTube Live API
- [ ] Historial de partidas
- [ ] Estadísticas de jugadores
- [ ] Modos de juego (Pool, Snooker)
- [ ] Chat integrado

## 📄 Licencia

MIT

---

**¡Tu app está lista! 🚀**

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
