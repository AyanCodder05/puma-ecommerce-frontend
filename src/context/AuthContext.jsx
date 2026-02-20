import { createContext, useContext, useState, useEffect } from 'react';
import { users, mockLogin } from '../data/users';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('puma-user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('puma-user') !== null;
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem('puma-user', JSON.stringify(user));
  }, [user]);

  const login = async (email, password) => {
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const result = mockLogin(email, password);
    
    if (result.success) {
      setUser(result.user);
      setIsAuthenticated(true);
      setLoading(false);
      return { success: true };
    }
    
    setLoading(false);
    return { success: false, message: result.message };
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('puma-user');
  };

  const updateProfile = (updates) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      return { success: true };
    }
    return { success: false, message: "User not authenticated" };
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
