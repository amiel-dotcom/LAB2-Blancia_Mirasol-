import React from "react";
import { useAppState } from "./state/AppStateContext";
import { TOGGLE_CART } from "./state/actions";

export default function Header() {
  const { state, dispatch } = useAppState();
  const itemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="header">
      <span className="logo-text">GEARHUB</span>

      <label className="header-search">
        <span>Search products</span>
        <input
          type="search"
          value={state.filters.searchQuery}
          onChange={(event) => dispatch({ type: 'SET_SEARCH_QUERY', payload: event.target.value })}
        />
      </label>

      <button className="cart-icon-button" onClick={() => dispatch({ type: TOGGLE_CART })}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        {itemCount > 0 && <span className="badge">{itemCount}</span>}
      </button>
    </header>
  );
}