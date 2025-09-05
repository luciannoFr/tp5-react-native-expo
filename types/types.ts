import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  RegisterFace: undefined;
  FaceLogin: undefined;
};

export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

export type LoginScreenProps = NativeStackScreenProps<RootStackParamList, 'Login'>;

export type RegisterFaceScreenProps = NativeStackScreenProps<RootStackParamList, 'RegisterFace'>;

export type FaceLoginScreenProps = NativeStackScreenProps<RootStackParamList, 'FaceLogin'>;


export interface FaceLoginProps {
  onLoginSuccess: () => void;
}

export interface LoginCardProps {
  onFaceLoginPress: () => void;
  onRegisterPress: () => void;
}