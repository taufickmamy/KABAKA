import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const SESSION_KEY = 'kabaka.auth-session';

export async function loadSession() {
  let value;

  try {
    if (Platform.OS === 'web') {
      value = typeof localStorage === 'undefined' ? null : localStorage.getItem(SESSION_KEY);
    } else {
      value = await SecureStore.getItemAsync(SESSION_KEY);
    }
  } catch {
    return null;
  }

  if (!value) return null;

  try {
    const session = JSON.parse(value);
    if (typeof session.accessToken === 'string' && session.user) return session;
  } catch {
    await clearSession();
  }

  return null;
}

export async function saveSession(session) {
  const value = JSON.stringify(session);

  if (Platform.OS === 'web') {
    if (typeof localStorage === 'undefined') {
      throw new Error('Tsy misy storage azo ampiasaina amin’ity navigateur ity.');
    }
    localStorage.setItem(SESSION_KEY, value);
    return;
  }

  await SecureStore.setItemAsync(SESSION_KEY, value);
}

export async function clearSession() {
  if (Platform.OS === 'web') {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(SESSION_KEY);
    return;
  }

  await SecureStore.deleteItemAsync(SESSION_KEY);
}
