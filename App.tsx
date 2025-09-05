import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import AppNavigation from "./components/navigation/AppNavigation";
import "./global.css";

export default function App() {
  return (
    <View className="flex-1">
      <AppNavigation />
      <StatusBar style="auto" />
    </View>
  );
}