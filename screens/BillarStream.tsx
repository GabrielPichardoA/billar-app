import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, TextInput, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLiveStream } from '@/hooks/useLiveStream';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    fontSize: 32,
    fontWeight: '900' as const,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 30,
    letterSpacing: 1,
  },
  statusBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    gap: 10,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#44ff44',
  },
  statusText: {
    color: '#00ffff',
    fontSize: 14,
    fontWeight: '600' as const,
  },
  section: {
    marginVertical: 15,
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 3,
    borderLeftColor: '#00ffff',
  },
  sectionTitle: {
    color: '#00ffff',
    fontSize: 14,
    fontWeight: '700' as const,
    marginBottom: 12,
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
  },
  playerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  playerInput: {
    backgroundColor: '#0a0a0f',
    borderWidth: 1,
    borderColor: '#00ffff',
    color: '#ffffff',
    padding: 8,
    borderRadius: 6,
    fontSize: 12,
    flex: 1,
    marginRight: 8,
  },
  playerScore: {
    color: '#00ffff',
    fontSize: 32,
    fontWeight: '900' as const,
    minWidth: 60,
    textAlign: 'right' as const,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
    marginBottom: 12,
  },
  scoreButton: {
    flex: 1,
    backgroundColor: '#00ffff',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center' as const,
  },
  scoreButtonText: {
    color: '#0a0a0f',
    fontWeight: '700' as const,
    fontSize: 14,
  },
  totalScore: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#00ffff',
  },
  totalLabel: {
    color: '#00ffff',
    fontSize: 14,
    fontWeight: '600' as const,
  },
  totalValue: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '900' as const,
  },
  resetButton: {
    backgroundColor: '#1a1a2e',
    borderWidth: 2,
    borderColor: '#ff4444',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center' as const,
    marginTop: 8,
  },
  resetButtonText: {
    color: '#ff4444',
    fontWeight: '700' as const,
    fontSize: 14,
  },
  message: {
    backgroundColor: '#1a1a2e',
    borderLeftWidth: 3,
    borderLeftColor: '#00ffff',
    padding: 16,
    borderRadius: 8,
    marginVertical: 20,
    marginBottom: 40,
  },
  messageText: {
    color: '#00ffff',
    fontSize: 13,
    fontWeight: '600' as const,
    lineHeight: 20,
  },
  boldText: {
    fontWeight: '900' as const,
    color: '#ffffff',
  },
  mainButton: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center' as const,
    marginVertical: 10,
  },
  mainButtonText: {
    color: '#ffffff',
    fontWeight: '900' as const,
    fontSize: 16,
  },
  secondaryButton: {
    backgroundColor: '#1a1a2e',
    borderWidth: 2,
    borderColor: '#00ffff',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center' as const,
    marginVertical: 8,
  },
  secondaryButtonText: {
    color: '#00ffff',
    fontWeight: '700' as const,
    fontSize: 14,
  },
});

export const BillarStream = () => {
  const [player1Name, setPlayer1Name] = useState('Jugador 1');
  const [player2Name, setPlayer2Name] = useState('Jugador 2');
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [streamTitle, setStreamTitle] = useState('🎱 Mi Partida de Billar');

  const { isLoggedIn, isStreaming, isLoading, error, login, logout, startLive, stopLive, openStream } = useLiveStream();

  const handleLogin = async () => {
    try {
      await login();
      Alert.alert('✅ Éxito', 'Conectado a YouTube correctamente');
    } catch (err) {
      Alert.alert('❌ Error', (err as Error).message || 'Error al conectar');
    }
  };

  const handleStartStream = async () => {
    if (!streamTitle.trim()) {
      Alert.alert('⚠️ Error', 'Ingresa un título para tu stream');
      return;
    }
    try {
      await startLive(streamTitle);
      Alert.alert('🔴 EN VIVO', 'Tu stream está en vivo en YouTube. ¡Abre YouTube para verlo!');
    } catch (err) {
      Alert.alert('❌ Error', (err as Error).message || 'Error al iniciar stream');
    }
  };

  const handleStopStream = async () => {
    try {
      await stopLive();
      Alert.alert('⏹️ Detenido', 'Stream finalizado. Video guardado en YouTube');
    } catch (err) {
      Alert.alert('❌ Error', (err as Error).message || 'Error al detener stream');
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      Alert.alert('❌ Error', 'Error al desconectar');
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#00ffff" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>🎱 BILLAR STREAM</Text>

        {/* Status */}
        <View style={styles.statusBar}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>✅ APLICACIÓN LISTA</Text>
        </View>

        {/* Players Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📊 Marcador</Text>

          {/* Player 1 */}
          <View>
            <View style={styles.playerRow}>
              <TextInput
                style={styles.playerInput}
                placeholder="Nombre Jugador 1"
                placeholderTextColor="#666"
                value={player1Name}
                onChangeText={setPlayer1Name}
              />
              <Text style={styles.playerScore}>{player1Score}</Text>
            </View>
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.scoreButton} onPress={() => setPlayer1Score(player1Score + 1)}>
                <Text style={styles.scoreButtonText}>+1</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.scoreButton}
                onPress={() => setPlayer1Score(Math.max(0, player1Score - 1))}
              >
                <Text style={styles.scoreButtonText}>-1</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.scoreButton} onPress={() => setPlayer1Score(player1Score + 5)}>
                <Text style={styles.scoreButtonText}>+5</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Player 2 */}
          <View style={{ marginTop: 16 }}>
            <View style={styles.playerRow}>
              <TextInput
                style={styles.playerInput}
                placeholder="Nombre Jugador 2"
                placeholderTextColor="#666"
                value={player2Name}
                onChangeText={setPlayer2Name}
              />
              <Text style={styles.playerScore}>{player2Score}</Text>
            </View>
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.scoreButton} onPress={() => setPlayer2Score(player2Score + 1)}>
                <Text style={styles.scoreButtonText}>+1</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.scoreButton}
                onPress={() => setPlayer2Score(Math.max(0, player2Score - 1))}
              >
                <Text style={styles.scoreButtonText}>-1</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.scoreButton} onPress={() => setPlayer2Score(player2Score + 5)}>
                <Text style={styles.scoreButtonText}>+5</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Total */}
          <View style={styles.totalScore}>
            <Text style={styles.totalLabel}>TOTAL</Text>
            <Text style={styles.totalValue}>{player1Score + player2Score}</Text>
          </View>

          <TouchableOpacity style={styles.resetButton} onPress={() => {
            Alert.alert('🔄 Reiniciar', '¿Estás seguro?', [
              { text: 'Cancelar' },
              { text: 'Reiniciar', onPress: () => { setPlayer1Score(0); setPlayer2Score(0); } }
            ]);
          }}>
            <Text style={styles.resetButtonText}>🔄 Reiniciar Marcador</Text>
          </TouchableOpacity>
        </View>

        {/* Info Message */}
        <View style={styles.message}>
          <Text style={styles.messageText}>
            <Text style={styles.boldText}>✅ Listo para transmitir en vivo</Text>
            {'\n\n'}
            <Text style={styles.boldText}>Pasos:</Text>
            {'\n'}
            1️⃣ Click en "📺 Conectar YouTube"
            {'\n'}
            2️⃣ Inicia sesión con tu Gmail
            {'\n'}
            3️⃣ Ingresa título para tu stream
            {'\n'}
            4️⃣ Click en "🔴 Ir en Vivo"
            {'\n'}
            5️⃣ Abre YouTube y ¡transmite!
            {'\n\n'}
            Los puntos se actualizan en tiempo real 📊
          </Text>
        </View>

        {/* YouTube Section */}
        {!isLoggedIn ? (
          <TouchableOpacity style={[styles.mainButton, { backgroundColor: '#ff4444' }]} onPress={handleLogin} disabled={isLoading}>
            <Text style={styles.mainButtonText}>📺 Conectar YouTube</Text>
          </TouchableOpacity>
        ) : (
          <>
            {!isStreaming && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>🎬 Título del Stream</Text>
                <TextInput
                  style={[styles.playerInput, { padding: 12 }]}
                  placeholder="Ej: Mi partida de billar"
                  placeholderTextColor="#666"
                  value={streamTitle}
                  onChangeText={setStreamTitle}
                />
              </View>
            )}

            {!isStreaming ? (
              <TouchableOpacity style={[styles.mainButton, { backgroundColor: '#ff4444' }]} onPress={handleStartStream} disabled={isLoading}>
                <Text style={styles.mainButtonText}>🔴 IR EN VIVO</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={[styles.mainButton, { backgroundColor: '#4444ff' }]} onPress={handleStopStream} disabled={isLoading}>
                <Text style={styles.mainButtonText}>⏹️ DETENER STREAM</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity style={styles.secondaryButton} onPress={openStream}>
              <Text style={styles.secondaryButtonText}>🌐 Ver en YouTube</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryButton} onPress={handleLogout}>
              <Text style={styles.secondaryButtonText}>👋 Desconectar</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
