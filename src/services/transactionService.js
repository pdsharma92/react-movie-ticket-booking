import axios from 'axios';
import { JSON_SERVER_BASE } from '../constants/api';

const api = axios.create({
  baseURL: JSON_SERVER_BASE,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

export function createTransaction({ movieId, price, currency, userId }) {
  return api.post('/transactions', {
    movieId,
    price,
    currency,
    userId,
  });
}

export function getTransactionsByUserId(userId) {
  return api.get('/transactions', {
    params: { userId },
  });
}

export function getMovies() {
  return api.get('/movies');
}
