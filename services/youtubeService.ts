import { GoogleSignin } from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as WebBrowser from 'expo-web-browser';

// Configurar Google Sign-In
export const configureGoogleSignIn = (webClientId: string) => {
  try {
    GoogleSignin.configure({
      webClientId: webClientId,
      scopes: [
        'https://www.googleapis.com/auth/youtube',
        'https://www.googleapis.com/auth/youtube.force-ssl',
        'https://www.googleapis.com/auth/userinfo.profile',
        'https://www.googleapis.com/auth/userinfo.email',
      ],
      offlineAccess: true,
      forceCodeForRefreshToken: true,
    });
  } catch (error) {
    console.error('Error configurando Google Sign-In:', error);
  }
};

// Login con Google
export const signInWithGoogle = async () => {
  try {
    // Verificar si Google Play Services está disponible
    try {
      const hasPlayServices = await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });
      
      if (!hasPlayServices) {
        throw new Error('Google Play Services no disponible');
      }
    } catch (playServicesError: any) {
      // Si Play Services no está disponible, ofrecer alternativa
      console.warn('⚠️ Google Play Services no disponible:', playServicesError.message);
      throw new Error(
        'Google Play Services no disponible.\n\n' +
        'Soluciones:\n' +
        '1. Si usas EMULADOR: crea uno con "Google Play System Image"\n' +
        '2. Si usas DISPOSITIVO: actualiza Google Play Services\n' +
        '3. O pide ayuda al desarrollador'
      );
    }

    const userInfo = await GoogleSignin.signIn();
    const tokens = await GoogleSignin.getTokens();

    // Guardar token de acceso
    await AsyncStorage.setItem('accessToken', tokens.accessToken);
    
    console.log('✅ Login exitoso');
    return userInfo;
  } catch (error: any) {
    console.error('❌ Error en login:', error);
    throw new Error(error.message || 'Error en autenticación con Google');
  }
};

// Logout
export const signOutGoogle = async () => {
  try {
    await GoogleSignin.signOut();
    await AsyncStorage.removeItem('accessToken');
    await AsyncStorage.removeItem('currentBroadcastId');
    console.log('✅ Sesión cerrada');
  } catch (error) {
    console.error('❌ Error cerrando sesión:', error);
    throw error;
  }
};

// Obtener token de acceso
export const getAccessToken = async (): Promise<string> => {
  try {
    const token = await AsyncStorage.getItem('accessToken');
    if (!token) throw new Error('No hay token guardado');
    return token;
  } catch (error) {
    console.error('❌ Error obteniendo token:', error);
    throw error;
  }
};

// Crear broadcast (emisión) en YouTube
export const createBroadcast = async (title: string, description: string) => {
  try {
    const accessToken = await getAccessToken();
    
    if (!accessToken) {
      throw new Error('No autenticado. Por favor inicia sesión primero.');
    }

    const response = await fetch(
      'https://www.googleapis.com/youtube/v3/liveBroadcasts?part=snippet,status,contentDetails',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          snippet: {
            title,
            description: description || 'Transmisión en vivo de Billar',
            scheduledStartTime: new Date().toISOString(),
          },
          status: {
            privacyStatus: 'public',
            selfDeclaredMadeForKids: false,
          },
          contentDetails: {
            enableDvr: true,
            enableContentEncryption: false,
            enableEmbed: true,
            recordFromStart: true,
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Error creando broadcast');
    }

    const data = await response.json();
    console.log('✅ Broadcast creado:', data.id);
    await AsyncStorage.setItem('currentBroadcastId', data.id);
    return data;
  } catch (error) {
    console.error('❌ Error creando broadcast:', error);
    throw error;
  }
};

// Iniciar transmisión en vivo
export const startBroadcast = async (broadcastId: string) => {
  try {
    const accessToken = await getAccessToken();
    
    if (!accessToken) {
      throw new Error('No autenticado');
    }

    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/liveBroadcasts/transition?part=status&id=${broadcastId}&broadcastStatus=live`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Error iniciando broadcast');
    }

    console.log('✅ Broadcast iniciado:', broadcastId);
    return await response.json();
  } catch (error) {
    console.error('❌ Error iniciando broadcast:', error);
    throw error;
  }
};

// Detener transmisión en vivo
export const stopBroadcast = async (broadcastId: string) => {
  try {
    const accessToken = await getAccessToken();
    
    if (!accessToken) {
      throw new Error('No autenticado');
    }

    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/liveBroadcasts/transition?part=status&id=${broadcastId}&broadcastStatus=complete`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Error deteniendo broadcast');
    }

    console.log('✅ Broadcast detenido:', broadcastId);
    await AsyncStorage.removeItem('currentBroadcastId');
    return await response.json();
  } catch (error) {
    console.error('❌ Error deteniendo broadcast:', error);
    throw error;
  }
};

// Obtener URL de YouTube del stream
export const getYoutubeStreamUrl = (broadcastId: string): string => {
  return `https://www.youtube.com/watch?v=${broadcastId}`;
};

// Abrir stream en YouTube
export const openYoutubeStream = async (broadcastId: string) => {
  try {
    const url = `https://www.youtube.com/watch?v=${broadcastId}`;
    await WebBrowser.openBrowserAsync(url);
  } catch (error) {
    console.error('❌ Error abriendo YouTube:', error);
    throw error;
  }
};

