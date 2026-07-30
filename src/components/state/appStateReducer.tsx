import type { Action } from './actions';
import type { State } from '../../types';

export const initialState: State = {
  products: [],
  cart: [],
  filters: {
    searchQuery: '',
    category: 'all',
    maxPrice: 100000,
    sortBy: 'default',
  },
  isCartOpen: false,
};

export function appStateReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'LOAD_PRODUCTS':
      return { ...state, products: action.payload };

    case 'SET_SEARCH_QUERY':
      return { ...state, filters: { ...state.filters, searchQuery: action.payload } };

    case 'SET_CATEGORY':
      return { ...state, filters: { ...state.filters, category: action.payload } };

    case 'SET_MAX_PRICE':
      return { ...state, filters: { ...state.filters, maxPrice: action.payload } };

    case 'SET_SORT_BY':
      return { ...state, filters: { ...state.filters, sortBy: action.payload } };

    case 'TOGGLE_CART':
      return { ...state, isCartOpen: !state.isCartOpen };

    case 'ADD_ITEM': {
      const existingItem = state.cart.find((item) => item.id === action.payload.id);

      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        };
      }

      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      };
    }

    case 'CHANGE_QUANTITY': {
      const nextCart = state.cart
        .map((item) => {
          if (item.id !== action.payload.id) {
            return item;
          }

          const nextQuantity = item.quantity + action.payload.delta;
          return nextQuantity > 0 ? { ...item, quantity: nextQuantity } : null;
        })
        .filter(Boolean) as State['cart'];

      return { ...state, cart: nextCart };
    }

    case 'REMOVE_ITEM':
      return { ...state, cart: state.cart.filter((item) => item.id !== action.payload) };

    case 'CLEAR_CART':
      return { ...state, cart: [] };

    default:
      return state;
  }
}