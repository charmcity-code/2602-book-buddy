import { Outlet, Link } from "react-router";
import "../index.css"; 

export default function Layout() {
  return (
    <>
      <nav className="NavBar">
        <Link to="/" className="NavBar-brand">📚 BookBuddy</Link>
        
        <div className="navbar-links">
          <Link to="/books" className="navbar-link">Books</Link>
          <Link to="/account" className="navbar-link">My Account</Link>
          <Link to="/login" className="navbar-btn btn-login">Login</Link>
          <Link to="/register" className="navbar-btn btn-register">Register</Link>
        </div>
      </nav>
      <main style={{ padding: "2rem" }}>
        <Outlet />
      </main>
    </>
  );
}