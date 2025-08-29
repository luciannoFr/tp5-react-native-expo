import { NativeStackScreenProps } from '@react-navigation/native-stack';

export interface FaceRegisterResponse {
  message: string;
  cuil: string;
}

export interface FaceRecognizeResponse {
  message: string;
  cuil?: string;
}

export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Register: undefined;
  RegisterFace: undefined;
  FaceLogin: { onLoginSuccess: () => void, LoginSuccess: () => void };
};

export type RegisterFaceScreenProps = NativeStackScreenProps<RootStackParamList, 'RegisterFace'>;
export type FaceLoginScreenProps = NativeStackScreenProps<RootStackParamList, 'FaceLogin'>;

export interface FaceButtonProps {
  onPress: () => void;
  title: string;
  disabled?: boolean;
  loading?: boolean;
}