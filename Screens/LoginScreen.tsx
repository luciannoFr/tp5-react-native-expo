import React, { useState } from 'react';
import { View } from 'react-native';
import LoginCard from '../components/LoginCard';
import FaceLogin from '../components/FaceLogin';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess: onParentLoginSuccess }) => {
  const [showFaceLogin, setShowFaceLogin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleFaceLoginPress = () => {
    setShowFaceLogin(true);
  };

  const handleLoginSuccess = () => {
    setShowFaceLogin(false);
    setIsAuthenticated(true);
    onParentLoginSuccess();
    
  };

  return (
    <View className="flex-1 justify-center items-center bg-gray-100 p-4">
      {showFaceLogin ? (
        <FaceLogin onLoginSuccess={handleLoginSuccess} />
      ) : (
        <LoginCard onFaceLoginPress={handleFaceLoginPress} />
      )}
    </View>
  );
};

export default LoginScreen;
