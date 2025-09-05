import React from 'react';
import { View, Text } from 'react-native';

const AlertMessage = ({ message, type }: { message: string; type: 'success' | 'error' }) => (
  <View className={`p-4 rounded-xl mb-4 ${type === 'success' ? 'bg-green-100' : 'bg-red-100'}`}>
    <Text className={`text-center ${type === 'success' ? 'text-green-700' : 'text-red-700'}`}>
      {message}
    </Text>
  </View>
);

export default AlertMessage;