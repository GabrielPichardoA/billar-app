import { useState, useCallback } from 'react';
import {
  createBroadcast,
  startBroadcast,
  stopBroadcast,
  getBroadcastStatus,
  openYoutubeStream,
} from '@/services/youtubeService';

interface StreamConfig {
  title: string;
  description: string;
}

interface UseStreamReturn {
  isStreaming: boolean;
  streamConfig: StreamConfig;
  isLoading: boolean;
  error: Error | null;
  broadcastId: string | null;
  startStream: (config: StreamConfig) => Promise<void>;
  stopStream: () => Promise<void>;
  updateConfig: (config: Partial<StreamConfig>) => void;
  openStream: () => Promise<void>;
}

export const useStream = (): UseStreamReturn => {
  const [isStreaming, setIsStreaming] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [broadcastId, setBroadcastId] = useState<string | null>(null);
  const [streamConfig, setStreamConfig] = useState<StreamConfig>({
    title: 'Partida de Billar en Vivo',
    description: 'Sígueme en esta emocionante partida de billar',
  });

  const startStream = useCallback(async (config: StreamConfig): Promise<void> => {
    setIsLoading(true);
    setError(null);
    try {
      console.log('Creando broadcast en YouTube...');
      
      // 1. Crear broadcast
      const broadcast = await createBroadcast(config.title, config.description);
      setBroadcastId(broadcast.id);
      
      console.log('Iniciando stream...');
      
      // 2. Iniciar transmisión
      await startBroadcast(broadcast.id);
      
      setIsStreaming(true);
      setStreamConfig(config);
    } catch (err) {
      const error = err as Error;
      setError(error);
      setIsStreaming(false);
      console.error('Error iniciando stream:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const stopStream = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setError(null);
    try {
      if (!broadcastId) {
        throw new Error('No hay stream activo');
      }
      
      console.log('Deteniendo stream...');
      await stopBroadcast(broadcastId);
      
      setIsStreaming(false);
      setBroadcastId(null);
    } catch (err) {
      const error = err as Error;
      setError(error);
      console.error('Error deteniendo stream:', error);
    } finally {
      setIsLoading(false);
    }
  }, [broadcastId]);

  const updateConfig = useCallback((config: Partial<StreamConfig>): void => {
    setStreamConfig(prev => ({ ...prev, ...config }));
  }, []);

  const openStream = useCallback(async (): Promise<void> => {
    try {
      if (!broadcastId) {
        throw new Error('No hay stream activo');
      }
      await openYoutubeStream(broadcastId);
    } catch (err) {
      const error = err as Error;
      setError(error);
      console.error('Error abriendo stream:', error);
    }
  }, [broadcastId]);

  return {
    isStreaming,
    streamConfig,
    isLoading,
    error,
    broadcastId,
    startStream,
    stopStream,
    updateConfig,
    openStream,
  };
};
