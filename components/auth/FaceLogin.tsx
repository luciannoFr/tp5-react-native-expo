import React, { useState, useRef } from 'react';
import { View, Text, TextInput, Alert, ActivityIndicator, TouchableOpacity, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { FaceLoginScreenProps } from '../../types/faceTypes';
import { faceApiService } from '../../services/FaceAppServices';

const FaceLoginScreen = ({ navigation }: FaceLoginScreenProps) => {
  const [loading, setLoading] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);
  const [cuil, setCuil] = useState('');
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
      console.log('Iniciando reconocimiento facial...');
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.5 });
      
      const response = await faceApiService.recognizeFace(cuil.trim(), photo.uri);
      
      console.log('Reconocimiento exitoso:', response);

      await AsyncStorage.setItem('isLoggedIn', 'true');
      await AsyncStorage.setItem('loginMethod', 'face');
      if (response.cuil) {
        await AsyncStorage.setItem('loggedInCuil', response.cuil);
      }
      
      Alert.alert(
        'Acceso Exitoso', 
        response.message, 
        [
          { 
            text: 'Continuar', 
            onPress: () => {
              navigation.reset({
                index: 0,
                routes: [{ name: 'Home' }],
              });
            }
          }
        ]
      );
      
    } catch (error: any) {
      console.error('Error en reconocimiento:', error);
      
      let errorTitle = 'Error de Reconocimiento';
      let errorMessage = error.message;
      
      if (error.message.includes('422')) {
        errorTitle = 'Rostro No Reconocido';
        errorMessage = 'No se pudo identificar tu rostro. Asegúrate de que la imagen sea clara y el CUIL sea correcto.';
      } else if (error.message.includes('No se encontró')) {
        errorTitle = 'Usuario No Registrado';
        errorMessage = 'Tu rostro no está registrado en el sistema. Por favor regístrate primero.';
      }
      
      Alert.alert(errorTitle, errorMessage, [
        {
          text: 'Registrarme',
          onPress: () => {
            setShowCamera(false);
            navigation.navigate('RegisterFace');
          }
        },
        {
          text: 'Intentar de Nuevo',
          style: 'cancel',
          onPress: () => {
            setShowCamera(false);
          }
        }
      ]);
      
    } finally {
      setLoading(false);
    }
  };

  if (showCamera) {
    return (
      <View className="flex-1">
        <View className="absolute z-10 top-16 left-0 right-0 p-5 bg-black/70 items-center">
          <Text className="text-2xl font-bold text-white mb-2">Acceso por Rostro</Text>
          <Text className="text-base text-gray-300 text-center">
            Posiciona tu rostro frente a la cámara y presiona "Reconocer Rostro"
          </Text>
        </View>

        <CameraView
          style={{ width, height }}
          facing="front"
          ref={cameraRef}
        />
        <View className="absolute bottom-10 left-0 right-0 items-center">
          <TouchableOpacity
            className="py-4 px-8 rounded-xl bg-blue-500"
            onPress={handlePhotoTaken}
            disabled={loading}
          >
            <Text className="text-white font-bold text-lg">Reconocer Rostro</Text>
          </TouchableOpacity>
        </View>
        
        {loading && (
          <View className="absolute inset-0 justify-center items-center bg-black/80">
            <ActivityIndicator size="large" color="#ffffff" />
            <Text className="text-white text-lg font-semibold mt-4">Reconociendo rostro...</Text>
            <Text className="text-gray-300 text-sm mt-2">
              Esto puede tomar unos segundos
            </Text>
          </View>
        )}
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50 p-5 justify-center">
      <View className="mb-10 items-center">
        <Text className="text-3xl font-bold text-gray-800 mb-2">Acceso por Rostro</Text>
        <Text className="text-base text-gray-600 text-center leading-6">
          Ingresa tu CUIL para iniciar el reconocimiento facial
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
      </View>

      <TouchableOpacity
        className={`h-14 rounded-xl justify-center items-center bg-blue-500 ${!cuil.trim() || loading ? 'opacity-50' : ''}`}
        onPress={handleStartCapture}
        disabled={!cuil.trim() || loading}
      >
        <Text className="text-base font-semibold text-white">Continuar</Text>
      </TouchableOpacity>
    </View>
  );
};

export default FaceLoginScreen;