import React from "react";
import { useAppState } from "./state/AppStateContext";
import { TOGGLE_CART, CHANGE_QUANTITY, REMOVE_ITEM } from "./state/actions";

export default function CartDrawer() {
  const { state, dispatch } = useAppState();

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <div
        className={`overlay ${state.isCartOpen ? "visible" : ""}`}
        onClick={() => dispatch({ type: TOGGLE_CART })}
      />
      <aside className={`cart-drawer ${state.isCartOpen ? "open" : ""}`}>
        <h2 className="cart-title">Shopping Cart</h2>

        {state.cart.length === 0 ? (
          <p className="empty-state">Your cart is empty.</p>
        ) : (
          <>
            <div className="cart-items">
              {state.cart.map((item) => (
                <div key={item.id} className="cart-item-row">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-info">
                    <p className="cart-item-name">{item.name}</p>
                    <p className="cart-item-price">${item.price.toFixed(2)}</p>
                    <div className="quantity-controls">
                      <button
                        onClick={() =>
                          dispatch({ type: CHANGE_QUANTITY, payload: { id: item.id, delta: -1 } })
                        }
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          dispatch({ type: CHANGE_QUANTITY, payload: { id: item.id, delta: 1 } })
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    className="delete-button"
                    aria-label="Remove item"
                    onClick={() => dispatch({ type: REMOVE_ITEM, payload: item.id })}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-row summary-total">
                <span>Total:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <button className="checkout-button">Proceed to Checkout</button>
              <button
                className="continue-shopping-button"
                onClick={() => dispatch({ type: TOGGLE_CART })}
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}