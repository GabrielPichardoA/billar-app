import { useState, useCallback } from 'react';
import { signInWithGoogle, signOutGoogle, configureGoogleSignIn } from '@/services/youtubeService';

// ⚠️ REEMPLAZA ESTO CON TU WEB CLIENT ID DE GOOGLE CLOUD
// Ve a: https://console.cloud.google.com/
// Credenciales → OAuth 2.0 → Web Client ID
const WEB_CLIENT_ID = 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com';

// Configurar al cargar el módulo
try {
  configureGoogleSignIn(WEB_CLIENT_ID);
} catch (error) {
  console.error('Error configurando Google:', error);
}

interface UseYoutubeAuthReturn {
  isLoggedIn: boolean;
  isLoading: boolean;
  error: Error | null;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useYoutubeAuth = (): UseYoutubeAuthReturn => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const login = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
      setIsLoggedIn(true);
    } catch (err) {
      const error = err as Error;
      setError(error);
      setIsLoggedIn(false);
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
    } catch (err) {
      const error = err as Error;
      setError(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    isLoggedIn,
    isLoading,
    error,
    login,
    logout,
  };
};
