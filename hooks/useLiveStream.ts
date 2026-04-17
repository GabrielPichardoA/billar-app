import { useState, useCallback } from 'react';
import {
  signInWithGoogle,
  signOutGoogle,
  createBroadcast,
  startBroadcast,
  stopBroadcast,
  openYoutubeStream,
  getYoutubeStreamUrl,
} from '@/services/youtubeService';

interface UseLiveStreamReturn {
  isLoggedIn: boolean;
  isStreaming: boolean;
  isLoading: boolean;
  error: string | null;
  broadcastId: string | null;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  startLive: (title?: string) => Promise<void>;
  stopLive: () => Promise<void>;
  openStream: () => Promise<void>;
}

export const useLiveStream = (): UseLiveStreamReturn => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [broadcastId, setBroadcastId] = useState<string | null>(null);

  const login = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
      setIsLoggedIn(true);
      console.log('✅ Sesión iniciada');
    } catch (err: any) {
      const errorMsg = err.message || 'Error en login';
      setError(errorMsg);
      console.error('❌ Error en login:', errorMsg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setError(null);
    try {
      await signOutGoogle();
      setIsLoggedIn(false);
      setIsStreaming(false);
      setBroadcastId(null);
      console.log('✅ Sesión cerrada');
    } catch (err: any) {
      const errorMsg = err.message || 'Error cerrando sesión';
      setError(errorMsg);
      console.error('❌ Error:', errorMsg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const startLive = useCallback(
    async (title: string = 'Transmisión de Billar en Vivo') => {
      if (!isLoggedIn) {
        setError('Debes iniciar sesión primero');
        return;
      }

      setIsLoading(true);
      setError(null);
      try {
        // 1. Crear broadcast
        console.log('📺 Creando broadcast...');
        const broadcast = await createBroadcast(title, 'Transmisión en vivo de billar');
        const newBroadcastId = broadcast.id;
        setBroadcastId(newBroadcastId);

        // 2. Iniciar transmisión
        console.log('🔴 Iniciando transmisión...');
        await startBroadcast(newBroadcastId);
        setIsStreaming(true);

        console.log('✅ ¡EN VIVO!', getYoutubeStreamUrl(newBroadcastId));
      } catch (err: any) {
        const errorMsg = err.message || 'Error iniciando transmisión';
        setError(errorMsg);
        setIsStreaming(false);
        setBroadcastId(null);
        console.error('❌ Error:', errorMsg);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoggedIn]
  );

  const stopLive = useCallback(async (): Promise<void> => {
    if (!broadcastId) {
      setError('No hay transmisión activa');
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      console.log('⏹️ Deteniendo transmisión...');
      await stopBroadcast(broadcastId);
      setIsStreaming(false);
      setBroadcastId(null);
      console.log('✅ Transmisión detenida');
    } catch (err: any) {
      const errorMsg = err.message || 'Error deteniendo transmisión';
      setError(errorMsg);
      console.error('❌ Error:', errorMsg);
    } finally {
      setIsLoading(false);
    }
  }, [broadcastId]);

  const openStream = useCallback(async (): Promise<void> => {
    if (!broadcastId) {
      setError('No hay transmisión activa');
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      await openYoutubeStream(broadcastId);
    } catch (err: any) {
      const errorMsg = err.message || 'Error abriendo YouTube';
      setError(errorMsg);
      console.error('❌ Error:', errorMsg);
    } finally {
      setIsLoading(false);
    }
  }, [broadcastId]);

  return {
    isLoggedIn,
    isStreaming,
    isLoading,
    error,
    broadcastId,
    login,
    logout,
    startLive,
    stopLive,
    openStream,
  };
};
