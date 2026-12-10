import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as authService from '../services/authService';
import { clearSession, loadSession, saveSession } from '../services/sessionStorage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState({
    accessToken: null,
    isLoading: true,
    user: null,
  });

  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      let storedSession = await loadSession();

      if (storedSession) {
        try {
          const response = await authService.getCurrentUser(storedSession.accessToken);
          storedSession = { ...storedSession, user: response.user };
          await saveSession(storedSession);
        } catch (error) {
          if (error.status === 401) {
            await clearSession();
            storedSession = null;
          }
        }
      }

      if (isMounted) {
        setSession({
          accessToken: storedSession?.accessToken || null,
          isLoading: false,
          user: storedSession?.user || null,
        });
      }
    }

    restoreSession().catch(() => {
      if (isMounted) setSession({ accessToken: null, isLoading: false, user: null });
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const establishSession = useCallback(async (authenticate, credentials) => {
    const response = await authenticate(credentials);
    if (!response.accessToken || !response.user) {
      throw new Error('Tsy feno ny valin’ny authentification avy amin’ny serveur.');
    }

    const nextSession = { accessToken: response.accessToken, user: response.user };
    await saveSession(nextSession);
    setSession({ ...nextSession, isLoading: false });
    return response.user;
  }, []);

  const signIn = useCallback(
    (credentials) => establishSession(authService.login, credentials),
    [establishSession],
  );

  const signUp = useCallback(
    (credentials) => establishSession(authService.register, credentials),
    [establishSession],
  );

  const signOut = useCallback(async () => {
    const accessToken = session.accessToken;
    setSession({ accessToken: null, isLoading: false, user: null });

    try {
      if (accessToken) await authService.logout(accessToken);
    } catch (error) {
      console.error('Tsy nahomby ny déconnexion tamin’ny serveur:', error.message);
    } finally {
      try {
        await clearSession();
      } catch (error) {
        console.error('Tsy afaka namafa ny session voatahiry:', error.message);
      }
    }
  }, [session.accessToken]);

  const value = useMemo(
    () => ({
      accessToken: session.accessToken,
      isAuthenticated: Boolean(session.user),
      isLoading: session.isLoading,
      signIn,
      signOut,
      signUp,
      user: session.user,
    }),
    [session, signIn, signOut, signUp],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
