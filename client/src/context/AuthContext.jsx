import { createContext, useContext, useMemo, useState } from "react";
import { api } from "../services/api";

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const stored = localStorage.getItem("ros_user");
    return stored ? JSON.parse(stored) : null;
  } catch {
    localStorage.removeItem("ros_user");
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  async function login(credentials) {
    const data = await api.login(credentials);
    localStorage.setItem("ros_user", JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }

  async function register(payload) {
    const data = await api.register(payload);
    localStorage.setItem("ros_user", JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }

  function logout() {
    localStorage.removeItem("ros_user");
    setUser(null);
  }

  const value = useMemo(() => ({ user, isAdmin: user?.role === "admin", login, register, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
