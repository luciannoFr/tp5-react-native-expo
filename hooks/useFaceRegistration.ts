import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface FaceRegistrationState {
  isRegistered: boolean;
  registeredCuil: string | null;
  loading: boolean;
}

export const useFaceRegistration = () => {
  const [state, setState] = useState<FaceRegistrationState>({
    isRegistered: false,
    registeredCuil: null,
    loading: true,
  });

  useEffect(() => {
    checkRegistrationStatus();
  }, []);

  const checkRegistrationStatus = async () => {
    try {
      const [hasRegistered, cuil] = await Promise.all([
        AsyncStorage.getItem('hasRegisteredFace'),
        AsyncStorage.getItem('registeredCuil'),
      ]);

      setState({
        isRegistered: hasRegistered === 'true',
        registeredCuil: cuil,
        loading: false,
      });
    } catch (error) {
      console.error('Error checking face registration status:', error);
      setState(prev => ({ ...prev, loading: false }));
    }
  };

  const updateRegistrationStatus = async (isRegistered: boolean, cuil?: string) => {
    try {
      if (isRegistered && cuil) {
        await AsyncStorage.setItem('hasRegisteredFace', 'true');
        await AsyncStorage.setItem('registeredCuil', cuil);
      } else {
        await AsyncStorage.removeItem('hasRegisteredFace');
        await AsyncStorage.removeItem('registeredCuil');
      }
      
      setState({
        isRegistered,
        registeredCuil: cuil || null,
        loading: false,
      });
    } catch (error) {
      console.error('Error updating face registration status:', error);
    }
  };

  const clearRegistration = () => updateRegistrationStatus(false);

  return {
    ...state,
    checkRegistrationStatus,
    updateRegistrationStatus,
    clearRegistration,
  };
};