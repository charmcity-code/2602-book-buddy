import { Link } from "react-router";
import { useAuth } from "../auth/useAuth";

/** Navbar with site navigation links */
export default function Navbar() {
  const { token, logout } = useAuth();

  return (
    <header>
      <Link className="brand" to="/">
        <img src="/books.png" alt="" />
        <span>Book Buddy</span>
      </Link>
      <nav>
        <Link to="/books">Books</Link>
        <Link to="/account">Account</Link>
        {token ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
