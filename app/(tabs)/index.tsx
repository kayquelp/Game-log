import React from 'react';
import { View, Text, Pressable, Image } from 'react-native';
import { Link } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '@/contexts/ThemeContext';

export default function HomeScreen() {
  const { colors, isDark, toggleTheme } = useTheme();

  return (
    <View style={{ 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center', 
      backgroundColor: colors.background, 
      padding: 20 
    }}>
      {/* Botão do Tema */}
      <Pressable 
        onPress={toggleTheme}
        style={{ 
          position: 'absolute', 
          top: 40, 
          right: 20, 
          padding: 10, 
          borderRadius: 20, 
          backgroundColor: colors.card 
        }}
      >
        <MaterialIcons 
          name={isDark ? 'wb-sunny' : 'nights-stay'} 
          size={24} 
          color={colors.text} 
        />
      </Pressable>

      {/* Logo */}
      <Image
        source={require('@/assets/images/Logo.png')}
        style={{ 
          width: 150, 
          height: 150, 
          marginBottom: 30,
          borderRadius: 20
        }}
      />

      <Text style={{ 
        fontSize: 32, 
        fontWeight: 'bold', 
        marginBottom: 10, 
        color: colors.text 
      }}>
        Game Log
      </Text>

      <Text style={{ 
        fontSize: 16, 
        marginBottom: 40, 
        color: colors.text 
      }}>
        Seu diário de jogos favoritos
      </Text>
      
      <Link href="/games" asChild>
        <Pressable style={{ 
          paddingVertical: 15,
          paddingHorizontal: 30,
          borderRadius: 30,
          backgroundColor: colors.primary,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10
        }}>
          <MaterialIcons name="play-arrow" size={24} color="white" />
          <Text style={{ 
            color: 'white', 
            fontSize: 18, 
            fontWeight: '600' 
          }}>
            Ver Meus Jogos
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}