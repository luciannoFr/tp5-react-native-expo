import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  RegisterFace: undefined;
  FaceLogin: undefined;
  ProductManagement: undefined;
  ScanAddProduct: undefined;
  EditProduct: { product: Product };
};

export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
export type LoginScreenProps = NativeStackScreenProps<RootStackParamList, 'Login'>;
export type RegisterFaceScreenProps = NativeStackScreenProps<RootStackParamList, 'RegisterFace'>;
export type FaceLoginScreenProps = NativeStackScreenProps<RootStackParamList, 'FaceLogin'>;
export type ProductManagementScreenProps = NativeStackScreenProps<RootStackParamList, 'ProductManagement'>;
export type ScanAddProductScreenProps = NativeStackScreenProps<RootStackParamList, 'ScanAddProduct'>;
export type EditProductScreenProps = NativeStackScreenProps<RootStackParamList, 'EditProduct'>;

export interface FaceLoginProps {
  onLoginSuccess: () => void;
}

export interface LoginCardProps {
  onFaceLoginPress: () => void;
  onRegisterPress: () => void;
}

export interface Product {
  id: number;
  code: string;
  name: string;
}