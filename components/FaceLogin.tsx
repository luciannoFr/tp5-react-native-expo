import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";

interface FaceLoginProps {
  onLoginSuccess: () => void;
}

const FaceLogin = ({ onLoginSuccess }: FaceLoginProps) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>("front");

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text>Necesitamos tu permiso para usar la cámara</Text>
        <Text onPress={requestPermission} style={{ color: "blue", marginTop: 10 }}>
          Conceder permiso
        </Text>
      </View>
    );
  }

  const toggleCamera = () => {
    setFacing(f => (f === "front" ? "back" : "front"));
  };

  const { width, height } = Dimensions.get("window");

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={{ width, height }}
        facing={facing}
      />
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={toggleCamera}>
          <Text style={styles.buttonText}>Cambiar cámara</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#10B981" }]}
          onPress={onLoginSuccess}
        >
          <Text style={[styles.buttonText, { color: "white" }]}>Login con cara</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FaceLogin;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  buttonContainer: {
    position: "absolute",
    bottom: 40,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: "#FFF",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  buttonText: { fontSize: 16, fontWeight: "bold" },
});
