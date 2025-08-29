import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface PasswordFieldProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

const PasswordField = ({ value, onChangeText, placeholder = "Contraseña" }: PasswordFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View className="mb-6">
      <View className="flex-row items-center bg-gray-50 rounded-lg px-4 py-3 border border-gray-200">
        <Ionicons name="lock-closed-outline" size={20} color="#6B7280" />
        <TextInput
          className="flex-1 ml-3 text-gray-800"
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={!showPassword}
          autoCapitalize="none"
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)} className="ml-2">
          <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color="#6B7280" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PasswordField;
