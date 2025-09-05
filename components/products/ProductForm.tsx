import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import useProducts from '../../hooks/useProducts';
import Loader from '../../components/common/Loader';
import AlertMessage from '../../components/common/AlertMessage';

interface ProductFormProps {
  initialProduct?: { id: number; code: string; name: string };
  onSave: (product: { id: number; code: string; name: string }) => void;
  navigation: any;
}

const ProductForm = ({ initialProduct, onSave, navigation }: ProductFormProps) => {
  const { updateProduct, loading, error } = useProducts();
  const [name, setName] = useState(initialProduct?.name || '');
  const [code, setCode] = useState(initialProduct?.code || '');

  useEffect(() => {
    if (initialProduct) {
      setName(initialProduct.name);
      setCode(initialProduct.code);
    }
  }, [initialProduct]);

  const handleSave = () => {
    if (!name.trim() || !code.trim()) {
      Alert.alert('Error', 'Nombre y código no pueden estar vacíos.');
      return;
    }
    const product = { id: initialProduct?.id || Date.now(), code, name };
    if (initialProduct) {
      updateProduct(product);
    }
    onSave(product); // Pasa el producto al padre (ScanAddProductScreen o EditProductScreen)
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{initialProduct ? 'Editar Producto' : 'Agregar Producto'}</Text>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Nombre</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
        />
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Código</Text>
        <TextInput
          style={styles.input}
          value={code}
          onChangeText={setCode}
          editable={!initialProduct} // Solo editable si es nuevo
        />
      </View>
      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleSave}
        disabled={loading}
      >
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>
      {loading && <Loader />}
      {error && <AlertMessage message={error} type="error" />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 24,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4a5568',
    marginBottom: 8,
  },
  input: {
    height: 56,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 16,
    backgroundColor: '#ffffff',
    fontSize: 16,
    color: '#2d3748',
  },
  saveButton: {
    backgroundColor: '#3182ce',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default ProductForm;