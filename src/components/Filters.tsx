import { useAppState } from './state/AppStateContext';
import type { State } from '../types';

export default function Filters() {
  const { state, dispatch } = useAppState();
  const categories = Array.from(new Set(state.products.map((product) => product.category))).sort((a, b) =>
    a.localeCompare(b),
  );

  return (
    <div className="filters">
      <h2>Explore</h2>

      <label>
        Category:
        <select
          value={state.filters.category}
          onChange={(event) => dispatch({ type: 'SET_CATEGORY', payload: event.target.value })}
        >
          <option value="all">All</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label>
        Max price:
        <input
          type="range"
          min="0"
          max="100000"
          value={state.filters.maxPrice}
          onChange={(event) => dispatch({ type: 'SET_MAX_PRICE', payload: Number(event.target.value) })}
        />
        <span>{state.filters.maxPrice}</span>
      </label>

      <label>
        Sort by:
        <select
          value={state.filters.sortBy}
          onChange={(event) =>
            dispatch({ type: 'SET_SORT_BY', payload: event.target.value as State['filters']['sortBy'] })
          }
        >
          <option value="default">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="title">Title</option>
        </select>
      </label>

      <p className="filters-help">Help Center</p>
    </div>
  );
}
