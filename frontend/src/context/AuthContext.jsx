import React, { createContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount: hydrate user from stored token
  useEffect(() => {
    const token = localStorage.getItem('apsco_token');
    if (!token) {
      setLoading(false);
      return;
    }

    api.get('/auth/me')
      .then((res) => setUser(res.data.user))
      .catch(() => {
        localStorage.removeItem('apsco_token');
        localStorage.removeItem('apsco_user');
      })
      .finally(() => setLoading(false));
  }, []);

  // Call after successful login/signup
  const login = useCallback((token, userData) => {
    localStorage.setItem('apsco_token', token);
    localStorage.setItem('apsco_user', JSON.stringify(userData));
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('apsco_token');
    localStorage.removeItem('apsco_user');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
