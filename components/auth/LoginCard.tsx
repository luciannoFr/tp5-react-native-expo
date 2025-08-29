import React, { useState } from 'react';
import { View, Alert } from 'react-native';
import InputField from '../common/InputFields';
import PasswordField from '../common/PasswordField';
import LoginButton from '../auth/LoginButton';
import FaceLoginButton from '../auth/FaceLoginButton';
import FaceRegisterButton from '../auth/FaceRegisterButton';
import { LoginCardProps } from '../../types/types';

const LoginCard = ({ onFaceLoginPress, onRegisterPress }: LoginCardProps) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Error', 'Por favor ingresa usuario y contraseña');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('Éxito', 'Login exitoso');
    }, 1500);
  };

  return (
    <View className="bg-white rounded-2xl shadow-lg p-6 mb-6 w-full">
      <InputField
        iconName="person-outline"
        placeholder="Ingresa tu usuario"
        value={username}
        onChangeText={setUsername}
      />
      <PasswordField value={password} onChangeText={setPassword} />
      <LoginButton onPress={handleLogin} isLoading={isLoading} />
      <FaceLoginButton onPress={onFaceLoginPress} />
      <FaceRegisterButton onPress={onRegisterPress} />
    </View>
  );
};

export default LoginCard;