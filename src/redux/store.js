import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './rootReducer';
import { CART_STORAGE_KEY } from '../constants/api';

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware({
      serializableCheck: false,
    });
  },
});

store.subscribe(() => {
  const items = store.getState().cart.items;
  sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
});

export { store };
