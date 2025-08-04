import React, { useState, useEffect } from 'react';
import { View, TextInput, Pressable, Text, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '@/contexts/ThemeContext';

export default function AddGameScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams();
  const [name, setName] = useState('');
  const [status, setStatus] = useState('Jogando');
  const [rating, setRating] = useState('');

  useEffect(() => {
    const loadGame = async () => {
      if (params.id) {
        try {
          const savedGames = await AsyncStorage.getItem('@gameLog_games');
          if (savedGames) {
            const game = JSON.parse(savedGames).find((g: any) => g.id === params.id);
            if (game) {
              setName(game.name);
              setStatus(game.status);
              setRating(game.rating || '');
            }
          }
        } catch (error) {
          Alert.alert('Erro', 'Falha ao carregar jogo');
        }
      }
    };
    loadGame();
  }, [params.id]);

  const handleSave = async () => {
    try {
      if (!name.trim()) {
        Alert.alert('Aviso', 'Digite o nome do jogo');
        return;
      }

      if (rating && (parseInt(rating) < 0 || parseInt(rating) > 10)) {
        Alert.alert('Aviso', 'A avaliação deve ser entre 0 e 10');
        return;
      }

      const newGame = {
        id: params.id?.toString() || Date.now().toString(),
        name,
        status,
        rating: rating || 'N/A'
      };

      const savedGames = await AsyncStorage.getItem('@gameLog_games');
      let games = savedGames ? JSON.parse(savedGames) : [];

      if (params.id) {
        games = games.map((g: any) => g.id === params.id ? newGame : g);
      } else {
        games = [...games, newGame];
      }

      await AsyncStorage.setItem('@gameLog_games', JSON.stringify(games));
      
      // Navegação corrigida
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/(tabs)/games');
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o jogo');
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: colors.background }}>
      <TextInput
        style={{
          padding: 15,
          marginBottom: 15,
          borderRadius: 8,
          backgroundColor: colors.card,
          color: colors.text
        }}
        placeholder="Nome do Jogo"
        placeholderTextColor={colors.text}
        value={name}
        onChangeText={setName}
      />

      <View style={{ 
        borderRadius: 8,
        marginBottom: 15,
        overflow: 'hidden',
        backgroundColor: colors.card
      }}>
        <Picker
          selectedValue={status}
          onValueChange={setStatus}
          style={{ color: colors.text }}
        >
          <Picker.Item label="Jogando" value="Jogando" />
          <Picker.Item label="Pausado" value="Pausado" />
          <Picker.Item label="Zerado" value="Zerado" />
          <Picker.Item label="Dropado" value="Dropado" />
        </Picker>
      </View>

      <TextInput
        style={{
          padding: 15,
          marginBottom: 15,
          borderRadius: 8,
          backgroundColor: colors.card,
          color: colors.text
        }}
        placeholder="Avaliação (0-10)"
        placeholderTextColor={colors.text}
        value={rating}
        onChangeText={(text) => {
          const numericValue = text.replace(/[^0-9]/g, '');
          if (numericValue === '' || (parseInt(numericValue) >= 0 && parseInt(numericValue) <= 10)) {
            setRating(numericValue);
          }
        }}
        keyboardType="numeric"
        maxLength={2}
      />

      <Pressable 
        style={{
          padding: 15,
          borderRadius: 8,
          alignItems: 'center',
          backgroundColor: colors.primary
        }}
        onPress={handleSave}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>
          {params.id ? 'Salvar Edição' : 'Adicionar Jogo'}
        </Text>
      </Pressable>
    </View>
  );
}