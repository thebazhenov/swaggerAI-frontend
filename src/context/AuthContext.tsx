import React, { createContext, useContext, useEffect, useState } from "react";

type AuthContextValue = {
  token: string | null;
  user: string | null; // email
  userId: number | null;
  isAuthenticated: boolean;
  login: (token?: string | null, user?: string | null, userId?: number | null) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue>({
  token: null,
  user: null,
  userId: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<string | null>(null);
  const [userId, setUserId] = useState<number | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("authToken");
    const storedUser = localStorage.getItem("authUser");
    const storedId = localStorage.getItem("authUserId");
    if (stored) setToken(stored);
    if (storedUser) setUser(storedUser);
    if (storedId) setUserId(Number(storedId));
  }, []);

  const login = (newToken?: string | null, newUser?: string | null, newUserId?: number | null) => {
    if (newToken) {
      setToken(newToken);
      localStorage.setItem("authToken", newToken);
    } else {
      setToken(null);
      localStorage.removeItem("authToken");
    }

    if (newUser != null) {
      setUser(newUser);
      localStorage.setItem("authUser", newUser);
    }

    if (newUserId != null) {
      setUserId(newUserId);
      localStorage.setItem("authUserId", String(newUserId));
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setUserId(null);
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    localStorage.removeItem("authUserId");
  };

  return (
    <AuthContext.Provider value={{ token, user, userId, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
