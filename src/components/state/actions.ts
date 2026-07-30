import type { Product, State } from '../../src/types';

export const LOAD_PRODUCTS = 'LOAD_PRODUCTS';
export const SET_SEARCH_QUERY = 'SET_SEARCH_QUERY';
export const SET_CATEGORY = 'SET_CATEGORY';
export const SET_MAX_PRICE = 'SET_MAX_PRICE';
export const SET_SORT_BY = 'SET_SORT_BY';
export const TOGGLE_CART = 'TOGGLE_CART';
export const ADD_ITEM = 'ADD_ITEM';
export const REMOVE_ITEM = 'REMOVE_ITEM';
export const CHANGE_QUANTITY = 'CHANGE_QUANTITY';
export const CLEAR_CART = 'CLEAR_CART';

export type Action =
  | { type: typeof LOAD_PRODUCTS; payload: Product[] }
  | { type: typeof SET_SEARCH_QUERY; payload: string }
  | { type: typeof SET_CATEGORY; payload: string }
  | { type: typeof SET_MAX_PRICE; payload: number }
  | { type: typeof SET_SORT_BY; payload: State['filters']['sortBy'] }
  | { type: typeof TOGGLE_CART }
  | { type: typeof ADD_ITEM; payload: Product }
  | { type: typeof REMOVE_ITEM; payload: string }
  | { type: typeof CHANGE_QUANTITY; payload: { id: string; delta: number } }
  | { type: typeof CLEAR_CART };

