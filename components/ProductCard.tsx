import { useAppState } from '../src/components/state/AppStateContext';
import type { Product } from '../src/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { dispatch } = useAppState();

  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-body">
        <h3>{product.name}</h3>
        <span className="product-category">{product.category}</span>
        <div className="product-row">
          <strong>${product.price.toFixed(2)}</strong>
          <button type="button" onClick={() => dispatch({ type: 'ADD_ITEM', payload: product })}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
