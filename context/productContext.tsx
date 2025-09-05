import React, { createContext, useContext, useState } from 'react';
import { Product } from '../types/types';

interface ProductContextType {
  products: Product[];
  loading: boolean;
  error: string | null;
  success: string | null;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, code: '12345', name: 'Producto Ejemplo 1' },
    { id: 2, code: '67890', name: 'Producto Ejemplo 2' },
    { id: 3, code: '11111', name: 'Producto Ejemplo 3' },
    { id: 4, code: '22222', name: 'Producto Ejemplo 4' },
    { id: 5, code: '33333', name: 'Producto Ejemplo 5' }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const addProduct = (product: Product) => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    setProducts(prevProducts => [...prevProducts, product]);
    setSuccess('Producto agregado con éxito');
    setLoading(false);
  };

  const updateProduct = (updatedProduct: Product) => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    setProducts(prevProducts => prevProducts.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    setSuccess('Producto modificado con éxito');
    setLoading(false);
  };

  const deleteProduct = (id: number) => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    setProducts(prevProducts => prevProducts.filter(p => p.id !== id));
    setSuccess('Producto eliminado con éxito');
    setLoading(false);
  };

  return (
    <ProductContext.Provider value={{ products, loading, error, success, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProductContext debe usarse dentro de un ProductProvider');
  }
  return context;
};