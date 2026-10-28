import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as authApi from '../../api/auth.api.js';
import { tokenStorage } from '../../api/client.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(tokenStorage.get()));

  // Al abrir la app, si hay token guardado, recupera al usuario.
  useEffect(() => {
    if (!tokenStorage.get()) return;
    authApi
      .getMe()
      .then(setUser)
      .catch(() => tokenStorage.clear())
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (credentials) => {
    const { user, token } = await authApi.login(credentials);
    tokenStorage.set(token);
    setUser(user);
    return user;
  }, []);

  const register = useCallback(async (data) => {
    const { user, token } = await authApi.register(data);
    tokenStorage.set(token);
    setUser(user);
    return user;
  }, []);

  const logout = useCallback(() => {
    tokenStorage.clear();
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
