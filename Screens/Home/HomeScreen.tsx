import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/types';

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const handleLogout = () => {
    navigation.navigate('Login');
  };

  const handleManageProducts = () => {
    navigation.navigate('ProductManagement');
  };

  return (
    <SafeAreaView className="flex-1 bg-blue-50">
      <StatusBar style="dark" />

      <ScrollView 
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 20 }}
      >
        <View className="bg-white rounded-2xl p-8 shadow-lg w-full max-w-md">
          <View className="items-center mb-6">
            <Text className="text-3xl font-bold text-gray-800 text-center">
              ¡Bienvenido!
            </Text>
            <Text className="text-gray-600 text-center mt-2">
              Has iniciado sesión correctamente
            </Text>
          </View>
          
          <View className="bg-green-50 rounded-lg p-4 border border-green-200 mb-6">
            <Text className="text-green-800 text-center font-medium">
              Autenticación exitosa
            </Text>
            <Text className="text-green-600 text-center text-sm mt-1">
              Reconocimiento facial completado
            </Text>
          </View>

          <TouchableOpacity 
            onPress={handleManageProducts}
            className="bg-blue-500 px-6 py-3 rounded-lg shadow mb-4"
          >
            <Text className="text-white font-semibold text-center">
              Gestionar Productos
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={handleLogout}
            className="bg-red-500 px-6 py-3 rounded-lg shadow"
          >
            <Text className="text-black font-semibold text-center">
              Cerrar Sesión
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;