import axios from 'axios';
import { AUTH_TOKEN_KEY, AUTH_USER_KEY, JSON_SERVER_BASE } from '../constants/api';

const api = axios.create({
  baseURL: JSON_SERVER_BASE,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

export function generateUserId() {
  return (
    'u' +
    Date.now().toString(36) +
    Math.random().toString(36).slice(2, 12) +
    Math.random().toString(36).slice(2, 8)
  );
}

export function stripPassword(user) {
  if (!user) return null;
  const { password: _p, ...rest } = user;
  return rest;
}

const AUTH_CHANGE_EVENT = 'movie-ticket-auth-change';

function notifyAuthChange() {
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function subscribeAuthChange(callback) {
  window.addEventListener(AUTH_CHANGE_EVENT, callback);
  return () => window.removeEventListener(AUTH_CHANGE_EVENT, callback);
}

export function saveAuthSession(user) {
  const safe = stripPassword(user);
  const token = `local-${safe.id}`;
  sessionStorage.setItem(AUTH_TOKEN_KEY, token);
  sessionStorage.setItem(AUTH_USER_KEY, JSON.stringify(safe));
  notifyAuthChange();
  return { auth: true, token, user: safe };
}

export function clearAuthSession() {
  sessionStorage.removeItem(AUTH_TOKEN_KEY);
  sessionStorage.removeItem(AUTH_USER_KEY);
  notifyAuthChange();
}

export function getStoredUser() {
  try {
    const raw = sessionStorage.getItem(AUTH_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function registerUser({ name, email, password, phone, role = 'user' }) {
  const id = generateUserId();
  const body = {
    id,
    name,
    email,
    password,
    phone: String(phone ?? ''),
    role,
  };
  const { data } = await api.post('/users', body);
  return saveAuthSession(data);
}

export async function loginUser({ email, password }) {
  const { data } = await api.get('/users', {
    params: { email },
  });
  const list = Array.isArray(data) ? data : [data];
  const user = list.find((u) => u.email === email && u.password === password);
  if (!user) {
    return { auth: false, token: 'Invalid email or password.' };
  }
  return saveAuthSession(user);
}
