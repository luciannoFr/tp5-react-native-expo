// AppNavigation.tsx
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import LoginScreen from "../../Screens/auth/LoginScreen";
import HomeScreen from "../../Screens/Home/HomeScreen";
import RegisterFaceScreen from "../../Screens/auth/RegisterFaceScreen";
import FaceLoginScreen from "../../Screens/auth/FaceLoginScreen";
import { RootStackParamList } from "../../types/types";

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="FaceLogin" component={FaceLoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="RegisterFace" component={RegisterFaceScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigation;