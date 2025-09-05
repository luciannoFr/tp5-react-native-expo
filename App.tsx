import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import AppNavigation from "./components/navigation/AppNavigation";
import "./global.css";
import { ProductProvider } from "./context/productContext";

export default function App() {
  return (
    <ProductProvider>
      <View className="flex-1">
        <AppNavigation />
        <StatusBar style="auto" />
    </View>
    </ProductProvider> 
  );
}