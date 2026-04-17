# ⚡ INICIO RÁPIDO - 5 MINUTOS

Tu app ya está lista. Solo 3 cosas que hacer:

## 1️⃣ Obtén tu Google Web Client ID (2 minutos)

- Ve a: https://console.cloud.google.com/
- Crea un proyecto llamado "BillarApp"
- Habilita YouTube Data API v3
- Crea credenciales OAuth → Aplicación web
- Copia tu **Web Client ID** (termina en `.apps.googleusercontent.com`)

## 2️⃣ Actualiza el archivo (1 minuto)

Abre: `hooks/useYoutubeAuth.ts`

Línea 5, reemplaza:
```typescript
const WEB_CLIENT_ID = 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com';
```

Por tu ID real:
```typescript
const WEB_CLIENT_ID = '123456789-abcdefgh.apps.googleusercontent.com';
```

Guarda (Ctrl+S)

## 3️⃣ Ejecuta (2 minutos)

```bash
npm start
```

Abre Expo Go en tu teléfono y escanea el QR.

## 🎮 Usa la app

1. Presiona **"📺 Conectar YouTube"**
   - Se abre Google
   - Ingresa tu Gmail
   
2. Una vez conectado:
   - Edita nombres (opcional)
   - Ingresa título de transmisión
   - Presiona **"🔴 Ir en Vivo"**
   
3. ¡TRANSMITIENDO!
   - Tu transmisión está en YouTube
   - Actualiza puntos con los botones
   - Todo se ve en vivo

4. Termina con **"⏹️ Detener"**

## 📺 Ya está!

Tu app completa de streaming de billar funciona.

¿Problemas? Lee [SETUP_GOOGLE.md](./SETUP_GOOGLE.md)
