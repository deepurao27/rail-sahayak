import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session from localStorage on app boot
  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedToken = localStorage.getItem('rail_sahayak_token');
        const storedUser = localStorage.getItem('rail_sahayak_user');
        
        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        } else {
          // Default to a pre-authenticated Operator for instant review/hackathon demo
          // Allows immediate exploration while still preserving full login/switch capabilities
          const defaultDemoUser = {
            id: 'usr-demo-op',
            name: "Rajesh Sharma (Senior Controller)",
            email: "controller@railsahayak.gov.in",
            role: "operator", // 'passenger' | 'operator' | 'admin'
            phone: "+91 98765 43210",
            stationAssigned: "NDLS - Northern Railway Command",
            zone: "Northern Railway (NR)",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
          };
          const demoToken = 'mock-jwt-token-operator';
          localStorage.setItem('rail_sahayak_token', demoToken);
          localStorage.setItem('rail_sahayak_user', JSON.stringify(defaultDemoUser));
          setToken(demoToken);
          setUser(defaultDemoUser);
        }
      } catch (e) {
        console.error("Auth init error:", e);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (credentials) => {
    setLoading(true);
    try {
      const data = await authApi.login(credentials);
      if (data.token && data.user) {
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem('rail_sahayak_token', data.token);
        localStorage.setItem('rail_sahayak_user', JSON.stringify(data.user));
        return { success: true, user: data.user };
      }
      return { success: false, message: 'Invalid credentials' };
    } catch (err) {
      return { success: false, message: err.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  // Quick switch for hackathon judges
  const switchRole = (newRole) => {
    const roleProfiles = {
      passenger: {
        id: 'usr-passenger',
        name: "Aakash Verma",
        email: "passenger@gmail.com",
        role: "passenger",
        phone: "+91 98112 34567",
        stationAssigned: "New Delhi",
        zone: "Passenger Traveler",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80"
      },
      operator: {
        id: 'usr-operator',
        name: "Rajesh Sharma (Senior Controller)",
        email: "controller@railsahayak.gov.in",
        role: "operator",
        phone: "+91 98765 43210",
        stationAssigned: "NDLS Operations Center",
        zone: "Northern Railway (NR)",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
      },
      admin: {
        id: 'usr-admin',
        name: "Pooja Deshmukh (Chief Director)",
        email: "admin@railsahayak.gov.in",
        role: "admin",
        phone: "+91 98200 99887",
        stationAssigned: "Railway Board New Delhi",
        zone: "Ministry of Railways",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
      }
    };

    const targetUser = roleProfiles[newRole] || roleProfiles.operator;
    const targetToken = `mock-jwt-token-${newRole}`;
    setUser(targetUser);
    setToken(targetToken);
    localStorage.setItem('rail_sahayak_token', targetToken);
    localStorage.setItem('rail_sahayak_user', JSON.stringify(targetUser));
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const data = await authApi.register(userData);
      if (data.token && data.user) {
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem('rail_sahayak_token', data.token);
        localStorage.setItem('rail_sahayak_user', JSON.stringify(data.user));
        return { success: true };
      }
      return { success: false, message: 'Registration failed' };
    } catch (err) {
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('rail_sahayak_token');
    localStorage.removeItem('rail_sahayak_user');
  };

  const value = {
    user,
    token,
    role: user?.role || 'passenger',
    isAuthenticated: !!token && !!user,
    loading,
    login,
    register,
    logout,
    switchRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
