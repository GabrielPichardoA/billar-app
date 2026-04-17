import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useYoutubeAuth } from '@/hooks/useYoutubeAuth';
import { useStream } from '@/hooks/useStream';

interface Player {
  name: string;
  score: number;
}

export default function BillarScoreboard() {
  const [players, setPlayers] = useState<Player[]>([
    { name: 'Jugador 1', score: 0 },
    { name: 'Jugador 2', score: 0 },
  ]);

  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editName, setEditName] = useState('');

  // Hooks de YouTube y Streaming
  const { isLoggedIn, isLoading: authLoading, error: authError, login, logout } = useYoutubeAuth();
  const { isStreaming, streamConfig, isLoading: streamLoading, error: streamError, startStream, stopStream, updateConfig, broadcastId, openStream } = useStream();

  const updateScore = (index: number, points: number) => {
    setPlayers(prev =>
      prev.map((p, i) =>
        i === index ? { ...p, score: Math.max(0, p.score + points) } : p
      )
    );
  };

  const updateName = (index: number, newName: string) => {
    setPlayers(prev =>
      prev.map((p, i) => (i === index ? { ...p, name: newName } : p))
    );
    setEditingIndex(null);
  };

  const resetScores = () => {
    setPlayers(prev => prev.map(p => ({ ...p, score: 0 })));
  };

  const handleLogin = async () => {
    try {
      await login();
      Alert.alert('✅ Conectado', 'Conectado a YouTube exitosamente');
    } catch (error) {
      Alert.alert('❌ Error', `Error de autenticación: ${(error as Error).message}`);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      Alert.alert('✅ Desconectado', 'Sesión cerrada');
    } catch (error) {
      Alert.alert('❌ Error', `Error cerrando sesión: ${(error as Error).message}`);
    }
  };

  const handleStartStream = async () => {
    if (!isLoggedIn) {
      Alert.alert('⚠️ No autenticado', 'Por favor conecta tu cuenta de YouTube primero');
      return;
    }

    try {
      await startStream({
        title: streamConfig.title || 'Partida de Billar en Vivo',
        description: streamConfig.description || 'Sígueme en esta emocionante partida de billar',
      });
      Alert.alert('🔴 EN VIVO', 'Tu stream ha sido iniciado en YouTube');
    } catch (error) {
      Alert.alert('❌ Error', `Error iniciando stream: ${(error as Error).message}`);
    }
  };

  const handleStopStream = async () => {
    try {
      await stopStream();
      Alert.alert('⏹️ Stream Detenido', 'Tu transmisión ha finalizado');
    } catch (error) {
      Alert.alert('❌ Error', `Error deteniendo stream: ${(error as Error).message}`);
    }
  };

  const handleOpenStream = async () => {
    try {
      await openStream();
    } catch (error) {
      Alert.alert('❌ Error', `Error abriendo YouTube: ${(error as Error).message}`);
    }
  };

  const totalScore = players.reduce((sum, p) => sum + p.score, 0);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>🎱 Billar Stream</Text>
          {isStreaming && (
            <View style={styles.liveBadge}>
              <Text style={styles.liveBadgeText}>🔴 EN VIVO</Text>
            </View>
          )}
        </View>

        {/* Error Messages */}
        {authError && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>❌ Error de autenticación: {authError.message}</Text>
          </View>
        )}

        {streamError && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>❌ Error de stream: {streamError.message}</Text>
          </View>
        )}

        {/* Login/Logout Buttons */}
        <View style={styles.authContainer}>
          {!isLoggedIn ? (
            <TouchableOpacity
              style={[styles.authButton, styles.loginBtn]}
              onPress={handleLogin}
              disabled={authLoading}
            >
              {authLoading ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <>
                  <Text style={styles.authButtonText}>📺 Conectar YouTube</Text>
                  <Text style={styles.authButtonSubtext}>Necesario para transmitir</Text>
                </>
              )}
            </TouchableOpacity>
          ) : (
            <View style={styles.loggedInContainer}>
              <Text style={styles.loggedInText}>✅ Conectado a YouTube</Text>
              <TouchableOpacity
                style={[styles.authButton, styles.logoutBtn]}
                onPress={handleLogout}
              >
                <Text style={styles.authButtonText}>Desconectar</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Jugadores */}
        <View style={styles.playersContainer}>
          {players.map((player, idx) => (
            <View key={idx} style={styles.playerCard}>
              {/* Nombre */}
              {editingIndex === idx ? (
                <TextInput
                  style={styles.nameInput}
                  value={editName}
                  onChangeText={setEditName}
                  onBlur={() => updateName(idx, editName || player.name)}
                  autoFocus
                  placeholder="Nombre del jugador"
                  placeholderTextColor="#999"
                />
              ) : (
                <TouchableOpacity
                  onPress={() => {
                    setEditingIndex(idx);
                    setEditName(player.name);
                  }}
                >
                  <Text style={styles.playerName}>{player.name}</Text>
                </TouchableOpacity>
              )}

              {/* Puntuación Grande */}
              <Text style={styles.scoreDisplay}>{player.score}</Text>

              {/* Botones de Control */}
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[styles.button, styles.decreaseBtn]}
                  onPress={() => updateScore(idx, -1)}
                >
                  <Text style={styles.buttonText}>-1</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.button, styles.increaseBtn]}
                  onPress={() => updateScore(idx, 1)}
                >
                  <Text style={styles.buttonText}>+1</Text>
                </TouchableOpacity>
              </View>

              {/* Botones Rápidos */}
              <View style={styles.quickButtonRow}>
                {[5, 10, 50].map(points => (
                  <TouchableOpacity
                    key={points}
                    style={[styles.button, styles.quickBtn]}
                    onPress={() => updateScore(idx, points)}
                  >
                    <Text style={styles.buttonText}>+{points}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Total */}
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total Puntos</Text>
          <Text style={styles.totalScore}>{totalScore}</Text>
        </View>

        {/* Botones de Control */}
        <View style={styles.controlsContainer}>
          <TouchableOpacity
            style={[styles.controlButton, styles.resetBtn]}
            onPress={resetScores}
          >
            <Text style={styles.controlButtonText}>Reiniciar Marcador</Text>
          </TouchableOpacity>

          {isLoggedIn && (
            <>
              <TouchableOpacity
                style={[
                  styles.controlButton,
                  isStreaming ? styles.stopStreamBtn : styles.startStreamBtn,
                ]}
                onPress={isStreaming ? handleStopStream : handleStartStream}
                disabled={streamLoading}
              >
                {streamLoading ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.controlButtonText}>
                    {isStreaming ? '⏹️ Detener Stream' : '🔴 Iniciar Stream'}
                  </Text>
                )}
              </TouchableOpacity>

              {isStreaming && broadcastId && (
                <TouchableOpacity
                  style={[styles.controlButton, styles.viewStreamBtn]}
                  onPress={handleOpenStream}
                >
                  <Text style={styles.controlButtonText}>📺 Ver en YouTube</Text>
                </TouchableOpacity>
              )}
            </>
          )}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          {isLoggedIn ? (
            <>
              <Text style={styles.footerText}>Conectado a YouTube ✅</Text>
              {isStreaming && <Text style={styles.footerTextLive}>🔴 Transmitiendo en vivo</Text>}
            </>
          ) : (
            <Text style={styles.footerText}>Conecta YouTube para transmitir en vivo</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1e',
  },
  content: {
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#00d4ff',
  },
  liveBadge: {
    backgroundColor: '#ff0000',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  liveBadgeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  errorContainer: {
    backgroundColor: '#7f1d1d',
    borderWidth: 1,
    borderColor: '#dc2626',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    color: '#fca5a5',
    fontSize: 14,
    fontWeight: '500',
  },
  authContainer: {
    marginBottom: 24,
  },
  authButton: {
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  loginBtn: {
    backgroundColor: '#1e40af',
  },
  logoutBtn: {
    backgroundColor: '#7c2d12',
  },
  authButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  authButtonSubtext: {
    color: '#ccc',
    fontSize: 12,
    marginTop: 4,
  },
  loggedInContainer: {
    backgroundColor: '#1a2e1a',
    borderWidth: 1,
    borderColor: '#16a34a',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  loggedInText: {
    color: '#86efac',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  playersContainer: {
    gap: 16,
    marginBottom: 24,
  },
  playerCard: {
    backgroundColor: '#1a1a2e',
    borderWidth: 2,
    borderColor: '#00d4ff',
    borderRadius: 16,
    padding: 16,
  },
  playerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00d4ff',
    marginBottom: 12,
    textAlign: 'center',
  },
  nameInput: {
    backgroundColor: '#0f0f1e',
    borderWidth: 1,
    borderColor: '#00d4ff',
    borderRadius: 8,
    color: '#fff',
    fontSize: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
    textAlign: 'center',
  },
  scoreDisplay: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  button: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  decreaseBtn: {
    backgroundColor: '#dc2626',
    flex: 1,
  },
  increaseBtn: {
    backgroundColor: '#16a34a',
    flex: 1,
  },
  quickButtonRow: {
    flexDirection: 'row',
    gap: 8,
  },
  quickBtn: {
    backgroundColor: '#00d4ff',
    opacity: 0.3,
    flex: 1,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  totalContainer: {
    backgroundColor: '#1a1a2e',
    borderWidth: 1,
    borderColor: '#00d4ff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14,
    color: '#999',
    marginBottom: 8,
  },
  totalScore: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#00d4ff',
  },
  controlsContainer: {
    gap: 12,
    marginBottom: 24,
  },
  controlButton: {
    paddingVertical: 16,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resetBtn: {
    backgroundColor: '#4b5563',
  },
  startStreamBtn: {
    backgroundColor: '#16a34a',
  },
  stopStreamBtn: {
    backgroundColor: '#dc2626',
  },
  viewStreamBtn: {
    backgroundColor: '#1e40af',
  },
  controlButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footer: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#1a1a2e',
    borderRadius: 8,
    marginBottom: 24,
  },
  footerText: {
    color: '#999',
    textAlign: 'center',
    fontSize: 12,
  },
  footerTextLive: {
    color: '#ff0000',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 4,
  },
});
