# 🔐 Integración YouTube Live API - React Native

Guía paso a paso para configurar YouTube Live Streaming en tu app de React Native.

## Requisitos Previos

- Cuenta de Google
- App de React Native con Expo
- Cliente de YouTube habilitado

## Paso 1: Crear Proyecto en Google Cloud

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Haz clic en el nombre del proyecto → Nuevo Proyecto
3. Nombre: `billar-stream-app`
4. Haz clic en Crear

## Paso 2: Habilitar YouTube Data API v3

1. En la barra de búsqueda, busca: `YouTube Data API v3`
2. Haz clic en el resultado
3. Presiona el botón Habilitar

## Paso 3: Crear Credenciales OAuth 2.0

1. Ve a **Credenciales** en el menú lateral
2. Haz clic en **+ Crear Credencial** → **ID de cliente OAuth**
3. Si no tienes pantalla de consentimiento, créala primero:
   - Tipo: **Externo**
   - Nombre de app: `Billar Stream`
   - Email de soporte: tu email

4. En OAuth 2.0, selecciona **Aplicación de escritorio**
5. Nombre: `billar-stream-mobile`
6. Haz clic en Crear

Copiarás el **Client ID** luego.

## Paso 4: Instalar Paquete de Google Sign-In

```bash
npx expo install @react-native-google-signin/google-signin
npx expo install expo-web-browser
npx expo install @react-native-async-storage/async-storage
```

## Paso 5: Configurar app.json

Agrega tus credenciales de Google a `app.json`:

```json
{
  "expo": {
    "plugins": [
      [
        "@react-native-google-signin/google-signin",
        {
          "iosClientId": "YOUR_IOS_CLIENT_ID.apps.googleusercontent.com",
          "androidClientId": "YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com",
          "webClientId": "YOUR_WEB_CLIENT_ID.apps.googleusercontent.com"
        }
      ]
    ]
  }
}
```

## Paso 6: Crear Servicio YouTube

Crea `services/youtubeService.ts`:

```typescript
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage';

GoogleSignin.configure({
  scopes: [
    'https://www.googleapis.com/auth/youtube',
    'https://www.googleapis.com/auth/youtube.force-ssl',
    'https://www.googleapis.com/auth/youtube.readonly',
  ],
});

export const signInWithGoogle = async () => {
  try {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    const tokens = await GoogleSignin.getTokens();
    
    await AsyncStorage.setItem('accessToken', tokens.accessToken);
    return userInfo;
  } catch (error) {
    console.error('Error signing in:', error);
    throw error;
  }
};

export const createBroadcast = async (title: string, description: string) => {
  const accessToken = await AsyncStorage.getItem('accessToken');
  
  const response = await fetch(
    'https://youtube.googleapis.com/youtube/v3/liveBroadcasts?part=snippet,status,contentDetails',
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        snippet: {
          title,
          description,
          scheduledStartTime: new Date().toISOString(),
        },
        status: {
          privacyStatus: 'public',
          selfDeclaredMadeForKids: false,
        },
      }),
    }
  );
  
  return response.json();
};

export const startBroadcast = async (broadcastId: string) => {
  const accessToken = await AsyncStorage.getItem('accessToken');
  
  const response = await fetch(
    `https://youtube.googleapis.com/youtube/v3/liveBroadcasts/transition?part=status&id=${broadcastId}&broadcastStatus=live`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    }
  );
  
  return response.json();
};

export const stopBroadcast = async (broadcastId: string) => {
  const accessToken = await AsyncStorage.getItem('accessToken');
  
  const response = await fetch(
    `https://youtube.googleapis.com/youtube/v3/liveBroadcasts/transition?part=status&id=${broadcastId}&broadcastStatus=complete`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    }
  );
  
  return response.json();
};
```

## Paso 7: Actualizar Hook useYoutubeAuth

Actualiza `hooks/useYoutubeAuth.ts`:

```typescript
import { useState, useCallback } from 'react';
import { signInWithGoogle } from '@/services/youtubeService';

export const useYoutubeAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const login = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
      setIsLoggedIn(true);
    } catch (err) {
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    isLoggedIn,
    login,
    isLoading,
    error,
  };
};
```

## Paso 8: Actualizar Componente Principal

Actualiza `screens/BillarScoreboard.tsx` para usar YouTube:

```typescript
import { useYoutubeAuth } from '@/hooks/useYoutubeAuth';
import { createBroadcast, startBroadcast } from '@/services/youtubeService';

export default function BillarScoreboard() {
  const { isLoggedIn, login } = useYoutubeAuth();
  const [broadcastId, setBroadcastId] = useState<string | null>(null);

  const handleStartStream = async () => {
    if (!isLoggedIn) {
      await login();
    }
    
    const broadcast = await createBroadcast(
      'Partida de Billar',
      'Sígueme en vivo'
    );
    
    setBroadcastId(broadcast.id);
    await startBroadcast(broadcast.id);
    setIsStreaming(true);
  };

  return (
    // ... rest of component
  );
}
```

## Troubleshooting

### Error: "User not allowed"
- Verifica que tu cuenta de YouTube está habilitada para streams
- Espera 24 horas si es una cuenta nueva

### Error: "Invalid Client"
- Verifica que el Client ID es correcto
- Regenera las credenciales si es necesario

### No aparece el botón de login
- Reinicia el servidor: `npm start -- --reset-cache`
- Verifica que `app.json` tiene la configuración correcta

## Recursos Útiles

- [YouTube Live API Docs](https://developers.google.com/youtube/v3)
- [Google Sign-In para React Native](https://github.com/react-native-google-signin/google-signin)
- [Expo Documentation](https://docs.expo.dev/)
