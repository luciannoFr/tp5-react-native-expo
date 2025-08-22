import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface FaceLoginButtonProps {
  onPress: () => void;
}

const FaceLoginButton = ({ onPress }: FaceLoginButtonProps) => (
  <TouchableOpacity
    onPress={onPress}
    className="flex-row items-center justify-center py-4 rounded-lg border-2 border-green-500 bg-green-50"
  >
    <Ionicons name="scan-outline" size={24} color="#10B981" />
    <Text className="text-green-600 font-semibold text-lg ml-2">Reconocimiento Facial</Text>
  </TouchableOpacity>
);

export default FaceLoginButton;
