/**
 * AuthContext manages the user's authentication state by storing a token,
 * It provides functions for the user to register, log in, and log out,
 * all of which update the token in state.
 */

import { createContext, useContext, useState } from "react";

// import.meta.env allows us to access environment variables,
// which are defined in a file named .env
const API = import.meta.env.VITE_API;

const AuthContext = createContext();

// export tokens and data states
export function AuthProvider({ children }) {
  const [token, setToken] = useState();
  const [data, setData] =useState();

// call and function to register an account
  const register = async (credentials) => {
    const response = await fetch(API + "/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    const result = await response.json();
    if (!response.ok) {
      throw Error(result.message);
    }
    setToken(result.token);
  };

// call and function for login
  const login = async (credentials) => {
    const response = await fetch(API + "/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    const result = await response.json();
    if (!response.ok) {
      throw Error(result.message);
    }
    setToken(result.token);
  };

  // call and function to display info on the account page


  const account = async () => {
    const response = await fetch(API + "/users/me", {
      method: "GET",
      headers:
      { "Authorization": `Bearer ${token}` },
    });
    const result = await response.json();
    if (!response.ok) {
      throw Error(result.message);
    }
    setData(result);
  };

  //set token to null on log out so info behind token doest stay present clear user data too 
  const logout = () => {
    setToken(null);
    setData(null);
  };


//destructure

  const value = { token, register, login, logout, account, data };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw Error("useAuth must be used within AuthProvider");
  return context;
}
