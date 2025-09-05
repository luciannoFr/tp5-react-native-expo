export const ProductService = {
    products: [
      { id: 1, code: '12345', name: 'Producto Ejemplo 1' },
      { id: 2, code: '67890', name: 'Producto Ejemplo 2' },
      { id: 3, code: '11111', name: 'Producto Ejemplo 3' },
      { id: 4, code: '25100', name: 'Producto Ejemplo 4' },
      { id: 5, code: '12121', name: 'Producto Ejemplo 5' },
      { id: 6, code: '12121', name: 'Producto Ejemplo 6' },
      { id: 7, code: '12121', name: 'Producto Ejemplo 7' },
      { id: 8, code: '12121', name: 'Producto Ejemplo 8' },
      { id: 9, code: '12121', name: 'Producto Ejemplo 9' },
      { id: 10, code: '12121', name: 'Producto Ejemplo 10' }
    ],
    addProduct: (product: { id: number; code: string; name: string }) => {
      ProductService.products.push(product);
    },
    updateProduct: (updatedProduct: { id: number; code: string; name: string }) => {
      const index = ProductService.products.findIndex(p => p.id === updatedProduct.id);
      if (index !== -1) ProductService.products[index] = updatedProduct;
    },
    deleteProduct: (id: number) => {
      ProductService.products = ProductService.products.filter(p => p.id !== id);
    },
  };