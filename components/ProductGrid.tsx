import { useEffect } from 'react';
import ProductCard from './ProductCard';
import { useAppState } from './state/AppStateContext';
import { getFilteredProducts } from './utils/selectors';
import productCatalog from '../products.json';

export default function ProductGrid() {
  const { state, dispatch } = useAppState();

  useEffect(() => {
    dispatch({ type: 'LOAD_PRODUCTS', payload: productCatalog as typeof productCatalog });
  }, [dispatch]);

  const visibleProducts = getFilteredProducts(state.products, state.filters);

  return (
    <div>
      {visibleProducts.length === 0 ? (
        <p>No products match your filters.</p>
      ) : (
        <div className="product-grid"> 
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}