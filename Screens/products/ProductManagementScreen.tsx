import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import useProducts from '../../hooks/useProducts';
import Loader from '../../components/common/Loader';
import AlertMessage from '../../components/common/AlertMessage';
import ProductListItem from '../../components/products/ProductListItem';

const ProductManagementScreen = ({ navigation }: { navigation: any }) => {
  const { products, loading, error, success, deleteProduct } = useProducts();
  console.log('Productos renderizados:', products.length);

  const handleDelete = (id: number) => {
    Alert.alert(
      'Confirmar Eliminación',
      '¿Estás seguro de eliminar este producto?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', onPress: () => deleteProduct(id) },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gestión de Productos</Text>
      {error && <AlertMessage message={error} type="error" />}
      {success && <AlertMessage message={success} type="success" />}
      <FlatList
        data={products}
        renderItem={({ item }) => (
          <ProductListItem
            product={item}
            onEdit={(product) => navigation.navigate('EditProduct', { product })}
            onDelete={handleDelete}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.emptyText}>No hay productos. Agrega uno!</Text>}
      />
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('ScanAddProduct')}
      >
        <Text style={styles.buttonText}>Agregar Producto (Escanear)</Text>
      </TouchableOpacity>
      {loading && <Loader />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 24,
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: 80,
  },
  addButton: {
    backgroundColor: '#48bb78',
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
  emptyText: {
    textAlign: 'center',
    color: '#a0aec0',
    fontSize: 16,
  },
});

export default ProductManagementScreen;