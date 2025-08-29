import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface InputFieldProps {
  iconName: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
}

const InputField = ({ iconName, placeholder, value, onChangeText, secureTextEntry }: InputFieldProps) => (
  <View className="mb-4">
    <View className="flex-row items-center bg-gray-50 rounded-lg px-4 py-3 border border-gray-200">
      <Ionicons name={iconName as any} size={20} color="#6B7280" />
      <TextInput
        className="flex-1 ml-3 text-gray-800"
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
      />
    </View>
  </View>
);

export default InputField;
