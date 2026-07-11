import { createSlice } from '@reduxjs/toolkit';
import { CART_STORAGE_KEY } from '../../constants/api';

function readCartFromSession() {
  try {
    const raw = sessionStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const initialState = {
  items: readCartFromSession(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addOrUpdateItem(state, action) {
      const incoming = action.payload;
      const idx = state.items.findIndex((i) => i.movieId === incoming.movieId);
      if (idx >= 0) {
        state.items[idx] = incoming;
      } else {
        state.items.push(incoming);
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter((i) => i.movieId !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addOrUpdateItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) => state.cart.items.length;
