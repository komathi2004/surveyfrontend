import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { login as apiLogin, verifyOTP as apiVerifyOTP, logout as apiLogout, getMe } from '../api/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const t = await AsyncStorage.getItem('token');
      if (t) {
        setToken(t);
        try {
          const res = await getMe();
          setUser(res.data.data);
        } catch { await AsyncStorage.removeItem('token'); }
      }
      setLoading(false);
    })();
  }, []);

  const loginWithPassword = async (email, mobile, password) => {
    const res = await apiLogin({ email, mobile, password });
    await AsyncStorage.setItem('token', res.data.token);
    setToken(res.data.token);
    setUser(res.data.data);
    return res.data.data;
  };

  const loginWithOTP = async (mobile, otp) => {
    const res = await apiVerifyOTP({ mobile, otp });
    await AsyncStorage.setItem('token', res.data.token);
    setToken(res.data.token);
    setUser(res.data.data);
    return res.data.data;
  };

  const signOut = async () => {
    try { await apiLogout(); } catch {}
    await AsyncStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, loginWithPassword, loginWithOTP, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);