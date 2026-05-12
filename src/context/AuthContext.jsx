import { createContext, useState, useEffect } from "react";
import { loginUser, registerUser } from "../api";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  async function login(credentials) {
    const data = await loginUser(credentials);
    if (data.token) {
      setToken(data.token);
      setUser(data.user);
    }
    return data;
  }

  async function register(data) {
    return await registerUser(data);
  }

  function logout() {
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}
