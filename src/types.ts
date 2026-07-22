interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string; // url to the product's image
  inStock: boolean;
}

interface CartItem extends Product {
  quantity: number;
}

interface State {
  products: Product[];
  cart: CartItem[];
  filters: {
    searchQuery: string;
    category: string;
    maxPrice: number;
    sortBy: 'default' | 'price-asc' | 'price-desc';
  };
  isCartOpen: boolean;
}