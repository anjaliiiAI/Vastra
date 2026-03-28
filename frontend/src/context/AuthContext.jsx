import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user,  setUser]  = useState(JSON.parse(localStorage.getItem('vastra_user'))  || null);
  const [token, setToken] = useState(localStorage.getItem('vastra_token') || null);

  const login = (userData, tokenData) => {
    setUser(userData);
    setToken(tokenData);
    localStorage.setItem('vastra_user',  JSON.stringify(userData));
    localStorage.setItem('vastra_token', tokenData);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('vastra_user');
    localStorage.removeItem('vastra_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);