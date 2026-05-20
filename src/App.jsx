import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./NavBar";
import Books from "./pages/Books";
import BookDetail from "./pages/BookDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Account from "./pages/Account";

function App() {
  const [token, setToken] = useState(localStorage.getItem("bb_token"));

  function handleLogin(newToken) {
    localStorage.setItem("bb_token", newToken);
    setToken(newToken);
  }

  function handleLogout() {
    localStorage.removeItem("bb_token");
    setToken(null);
  }

  return (
    <BrowserRouter>
      <NavBar token={token} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Navigate to="/books" />} />
        <Route path="/books" element={<Books />} />
        <Route path="/books/:id" element={<BookDetail token={token} />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register onLogin={handleLogin} />} />
        <Route path="/account" element={<Account token={token} />} />
        <Route path="*" element={<Navigate to="/books" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
