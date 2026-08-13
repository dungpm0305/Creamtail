import { create } from 'zustand';
import { staticProducts, type Product } from '../services/staticData';

interface ProductState {
  products: Product[];
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
}

export const useProductStore = create<ProductState>((set) => ({
  products: staticProducts,
  selectedProduct: null,
  setSelectedProduct: (product) => set({ selectedProduct: product }),
}));
