import React, { useState, useRef } from 'react';
import { View, Text, TextInput, Alert, ActivityIndicator, TouchableOpacity, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { RegisterFaceScreenProps } from '../../types/faceTypes';
import { faceApiService } from '../../services/FaceAppServices';

const RegisterFaceScreen = ({ navigation }: RegisterFaceScreenProps) => {
  const [cuil, setCuil] = useState('');
  const [loading, setLoading] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const { width, height } = Dimensions.get("window");

  if (!permission) {
    return <View />;
  }
  if (!permission.granted) {
    return (
      <View className="flex-1 justify-center items-center p-5">
        <Text className="text-base text-center">Necesitamos tu permiso para usar la cámara</Text>
        <TouchableOpacity onPress={requestPermission} className="mt-4 p-3 rounded-xl bg-blue-500">
          <Text className="text-white font-bold">Conceder permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const validateCuil = (cuilValue: string): boolean => {
    const trimmedCuil = cuilValue.trim();
    if (trimmedCuil.length < 8) {
      Alert.alert('Error', 'El CUIL debe tener al menos 8 dígitos');
      return false;
    }
    return true;
  };

  const handleStartCapture = () => {
    if (!validateCuil(cuil)) return;
    setShowCamera(true);
  };

  const handlePhotoTaken = async () => {
    if (!cameraRef.current) return;
    setLoading(true);

    try {
      console.log('Iniciando registro facial...');
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.5 });
      const response = await faceApiService.registerFace(cuil.trim(), photo.uri);
      
      console.log('Registro exitoso:', response);
      
      await AsyncStorage.setItem('hasRegisteredFace', 'true');
      await AsyncStorage.setItem('registeredCuil', cuil.trim());
      
      Alert.alert(
        'Registro Exitoso', 
        `Rostro registrado para CUIL: ${response.cuil}`, 
        [
          { 
            text: 'OK', 
            onPress: () => navigation.goBack() 
          }
        ]
      );
    } catch (error: any) {
      console.error('Error en registro:', error);
      Alert.alert('Error de Registro', error.message);
      setShowCamera(false);
    } finally {
      setLoading(false);
    }
  };

  const testConnection = async () => {
    setLoading(true);
    try {
      const result = await faceApiService.testConnection();
      Alert.alert(
        result.status === 405 ? ' Conexión OK' : ' Estado de Conexión',
        result.message
      );
    } catch (error: any) {
      Alert.alert(' Error de Conexión', error.message);
    } finally {
      setLoading(false);
    }
  };

  if (showCamera) {
    return (
      <View className="flex-1">
        <View className="absolute z-10 top-16 left-0 right-0 p-5 bg-black/70 items-center">
          <Text className="text-2xl font-bold text-white mb-2">Captura de Rostro</Text>
          <Text className="text-base text-gray-300 text-center">
            Posiciona tu rostro en el centro de la cámara para un registro exitoso.
          </Text>
        </View>
        <CameraView
          ref={cameraRef}
          style={{ flex: 1 }}
          facing="front"
        />
        <View className="absolute bottom-10 left-0 right-0 items-center">
          <TouchableOpacity 
            className={`py-4 px-8 rounded-xl bg-blue-500 ${loading ? 'opacity-50' : ''}`}
            onPress={handlePhotoTaken}
            disabled={loading}
          >
            <Text className="text-white font-bold text-lg">
              {loading ? 'Registrando...' : 'Registrar Rostro'}
            </Text>
          </TouchableOpacity>
        </View>
        {loading && (
          <View className="absolute inset-0 justify-center items-center bg-black/80">
            <ActivityIndicator size="large" color="#ffffff" />
            <Text className="text-white text-lg font-semibold mt-4">Registrando rostro...</Text>
            <Text className="text-gray-300 text-sm mt-2">CUIL: {cuil}</Text>
          </View>
        )}
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50 p-5">
      <View className="mt-10 mb-10 items-center">
        <Text className="text-3xl font-bold text-gray-800 mb-2">Registro Facial</Text>
        <Text className="text-base text-gray-600 text-center leading-6">
          Ingresa tu CUIL y toma una foto de tu rostro para registrarte.
        </Text>
      </View>
      <View className="mb-10">
        <Text className="text-base font-semibold text-gray-700 mb-2">CUIL/CUIT</Text>
        <TextInput
          className="h-14 border border-gray-300 rounded-xl px-4 bg-white text-base text-gray-800"
          placeholder="Ejemplo: 20123456789"
          value={cuil}
          onChangeText={setCuil}
          keyboardType="numeric"
          maxLength={11}
          editable={!loading}
        />
        <Text className="text-sm text-gray-600 mt-2">
          El CUIL debe tener entre 8 y 11 dígitos.
        </Text>
      </View>
      <View className="flex-row justify-between gap-3">
        <TouchableOpacity
          className={`flex-1 h-14 rounded-xl justify-center items-center bg-white border border-gray-300 ${loading ? 'opacity-50' : ''}`}
          onPress={testConnection}
          disabled={loading}
        >
          <Text className="text-base font-semibold text-gray-700">
            {loading ? 'Probando...' : 'Test Conexión'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={`flex-1 h-14 rounded-xl justify-center items-center bg-blue-500 ${(!cuil.trim() || loading) ? 'opacity-50' : ''}`}
          onPress={handleStartCapture}
          disabled={!cuil.trim() || loading}
        >
          <Text className="text-base font-semibold text-white">
            Continuar
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default RegisterFaceScreen;