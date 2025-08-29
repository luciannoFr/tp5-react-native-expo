import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

interface FaceRegisterButtonProps {
  onPress: () => void;
  disabled?: boolean;
  isRegistered?: boolean;
}

const FaceRegisterButton: React.FC<FaceRegisterButtonProps> = ({ 
  onPress, 
  disabled = false,
  isRegistered = false 
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button, 
        disabled && styles.disabled,
        isRegistered && styles.registered
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <View style={styles.content}>
        <Text style={styles.icon}>
          {isRegistered ? '' : ''}
        </Text>
        <Text style={[styles.text, isRegistered && styles.registeredText]}>
          {isRegistered ? 'Rostro Registrado' : 'Registrar Rostro'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#3b82f6',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginVertical: 8,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  disabled: {
    backgroundColor: '#9ca3af',
    shadowOpacity: 0,
    elevation: 0,
  },
  registered: {
    backgroundColor: '#f3f4f6',
    borderColor: '#10b981',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
    marginRight: 12,
  },
  text: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  registeredText: {
    color: '#10b981',
  },
});

export default FaceRegisterButton;