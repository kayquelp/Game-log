import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '@/contexts/ThemeContext';

type Game = {
  id: string;
  name: string;
  status: string;
  rating: string;
};

export default function GamesScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const router = useRouter();
  const [games, setGames] = useState<Game[]>([]);

  const loadGames = async () => {
    try {
      const savedGames = await AsyncStorage.getItem('@gameLog_games');
      if (savedGames) setGames(JSON.parse(savedGames));
    } catch (error) {
      Alert.alert('Erro', 'Falha ao carregar jogos');
    }
  };

  useEffect(() => {
    loadGames();
  }, []);

  const deleteGame = async (id: string) => {
    Alert.alert(
      'Confirmar',
      'Deseja excluir este jogo?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          onPress: async () => {
            try {
              const updatedGames = games.filter(game => game.id !== id);
              await AsyncStorage.setItem('@gameLog_games', JSON.stringify(updatedGames));
              setGames(updatedGames);
            } catch (error) {
              Alert.alert('Erro', 'Falha ao excluir jogo');
            }
          }
        }
      ]
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Pressable 
        onPress={toggleTheme}
        style={{ 
          position: 'absolute', 
          top: 10, 
          right: 20, 
          padding: 10, 
          borderRadius: 20, 
          zIndex: 1, 
          backgroundColor: colors.card 
        }}
      >
        <MaterialIcons 
          name={isDark ? 'wb-sunny' : 'nights-stay'} 
          size={24} 
          color={colors.text} 
        />
      </Pressable>

      <FlatList
        data={games}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ 
            padding: 16,
            marginBottom: 12,
            borderRadius: 8,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: colors.card,
            marginHorizontal: 16,
            marginTop: 16
          }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 4, color: colors.text }}>{item.name}</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ 
                  fontWeight: '500',
                  color: item.status === 'Jogando' ? colors.status.playing :
                         item.status === 'Pausado' ? colors.status.paused :
                         item.status === 'Zerado' ? colors.status.completed :
                         colors.status.dropped
                }}>
                  {item.status}
                </Text>
                <Text style={{ fontWeight: 'bold', color: colors.text }}>
                  Avaliação: {item.rating || 'N/A'}
                </Text>
              </View>
            </View>
            
            <View style={{ flexDirection: 'row', gap: 15 }}>
              <Pressable onPress={() => router.push({ pathname: '/add-game', params: { id: item.id }})}>
                <MaterialIcons name="edit" size={24} color={colors.primary} />
              </Pressable>
              
              <Pressable onPress={() => deleteGame(item.id)}>
                <MaterialIcons name="delete" size={24} color={colors.status.dropped} />
              </Pressable>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 32, color: colors.text }}>Nenhum jogo cadastrado</Text>
        }
        contentContainerStyle={{ paddingBottom: 80 }}
      />

      <Pressable 
        style={{
          position: 'absolute',
          right: 20,
          bottom: 20,
          width: 56,
          height: 56,
          borderRadius: 28,
          justifyContent: 'center',
          alignItems: 'center',
          elevation: 4,
          backgroundColor: colors.primary
        }}
        onPress={() => router.push('/add-game')}
      >
        <MaterialIcons name="add" size={24} color="white" />
      </Pressable>
    </View>
  );
}