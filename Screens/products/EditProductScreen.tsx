import React from 'react';
import { EditProductScreenProps } from '../../types/types';
import ProductForm from '../../components/products/ProductForm';

const EditProductScreen = ({ route, navigation }: EditProductScreenProps) => {
  const { product } = route.params;

  const handleSave = () => {
  };

  return <ProductForm initialProduct={product} onSave={handleSave} navigation={navigation} />;
};

export default EditProductScreen;