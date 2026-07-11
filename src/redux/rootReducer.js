import { moviesReducer } from './moviesData';
import cartReducer from './cart/cartSlice';

const rootReducer = {
  moviesData: moviesReducer,
  cart: cartReducer,
};

export default rootReducer;
