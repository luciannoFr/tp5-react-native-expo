import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Dimensions, StyleSheet, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import BarcodeScanner from '../../components/common/BarcodeScanner';
import useProducts from '../../hooks/useProducts';
import Loader from '../../components/common/Loader';
import AlertMessage from '../../components/common/AlertMessage';
import ProductForm from '../../components/products/ProductForm';

const ScanAddProductScreen = ({ navigation }: { navigation: any }) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [scannedCode, setScannedCode] = useState<string | null>(null);
  const { addProduct, loading, error } = useProducts();
  const cameraRef = useRef<CameraView>(null);
  const { width, height } = Dimensions.get('window');

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>Necesitamos permiso para la cámara</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.permissionButton}>
          <Text style={styles.buttonText}>Conceder permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (!scanned && data) {
      setScanned(true);
      setScannedCode(data);
      Alert.alert('Código Escaneado', `Código: ${data}. Ahora ingresa el nombre.`);
    }
  };

  if (scanned && scannedCode) {
    return (
      <ProductForm
        initialProduct={{ id: Date.now(), code: scannedCode, name: '' }}
        onSave={(newProduct) => {
          addProduct(newProduct);
          console.log('Guardando producto:', newProduct);
        }}
        navigation={navigation}
      />
    );
  }

  return (
    <View style={styles.scannerContainer}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Escanear Código</Text>
        <Text style={styles.headerSubtitle}>Apunta a un QR o código de barras</Text>
      </View>
      <BarcodeScanner
        ref={cameraRef}
        onBarcodeScanned={handleBarCodeScanned}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={[styles.scanFrame, {
        top: height / 4,
        left: width / 6,
        width: width * 2 / 3,
        height: height / 3,
      }]} />
      {loading && <Loader />}
      {error && <AlertMessage message={error} type="error" />}
    </View>
  );
};

const styles = StyleSheet.create({
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  permissionText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
  },
  permissionButton: {
    backgroundColor: '#3182ce',
    padding: 12,
    borderRadius: 12,
  },
  scannerContainer: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 64,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    alignItems: 'center',
    zIndex: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#e2e8f0',
    textAlign: 'center',
  },
  scanFrame: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: '#ffffff',
    borderRadius: 12,
    backgroundColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default ScanAddProductScreen;