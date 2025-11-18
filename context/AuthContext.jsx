import React, { createContext, useState, useEffect } from 'react';
import api from '../api'; 
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const username = localStorage.getItem('username');
    if (username) {
      setUser({ username }); 
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password }); 
    localStorage.setItem('username', res.data.username); 
    setUser({ username: res.data.username });
  };

  const logout = () => {
    localStorage.removeItem('username');
    setUser(null);
    api.post('/auth/logout'); 
    navigate('/login'); 
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};