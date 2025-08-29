import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

interface LoginButtonProps {
  onPress: () => void;
  isLoading: boolean;
  title?: string;
}

const LoginButton = ({ onPress, isLoading, title = "Iniciar Sesión" }: LoginButtonProps) => (
  <TouchableOpacity
    onPress={onPress}
    disabled={isLoading}
    className={`py-4 rounded-lg mb-4 ${isLoading ? 'bg-blue-300' : 'bg-blue-600'}`}
  >
    <Text className="text-white text-center font-semibold text-lg">
      {isLoading ? 'Iniciando sesión...' : title}
    </Text>
  </TouchableOpacity>
);

export default LoginButton;
