import { useProductContext } from '../context/productContext';

const useProducts = () => {
  return useProductContext();
};

export default useProducts;