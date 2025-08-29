// screens/auth/LoginScreen.tsx
import React from 'react';
import { View } from 'react-native';
import LoginCard from '../../components/auth/LoginCard';
import { LoginScreenProps } from '../../types/types';

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const handleFaceLoginPress = () => {
    navigation.navigate('FaceLogin'); 
  };

  const handleRegisterPress = () => {
    navigation.navigate('RegisterFace');
  };

  return (
    <View className="flex-1 justify-center items-center bg-gray-100 p-4">
      <LoginCard
        onFaceLoginPress={handleFaceLoginPress}
        onRegisterPress={handleRegisterPress}
      />
    </View>
  );
};

export default LoginScreen;