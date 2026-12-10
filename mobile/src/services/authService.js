import { apiRequest } from './api';

export function register(credentials) {
  return apiRequest('/auth/register', { method: 'POST', body: credentials });
}

export function login(credentials) {
  return apiRequest('/auth/login', { method: 'POST', body: credentials });
}

export function getCurrentUser(accessToken) {
  return apiRequest('/auth/me', { accessToken });
}

export function logout(accessToken) {
  return apiRequest('/auth/logout', { method: 'POST', accessToken });
}
