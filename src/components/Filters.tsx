import { useAppState } from './state/AppStateContext';
import type { State } from '../types';

export default function Filters() {
  const { state, dispatch } = useAppState();

  return (
    <div className="filters">
      <h3>Filters</h3>

      <label>
        Search:
        <input
          type="text"
          value={state.filters.searchQuery}
          onChange={(event) => dispatch({ type: 'SET_SEARCH_QUERY', payload: event.target.value })}
        />
      </label>

      <label>
        Category:
        <select
          value={state.filters.category}
          onChange={(event) => dispatch({ type: 'SET_CATEGORY', payload: event.target.value })}
        >
          <option value="all">All</option>
          <option value="Audio">Audio</option>
          <option value="Peripherals">Peripherals</option>
          <option value="Accessories">Accessories</option>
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
    </div>
  );
}
