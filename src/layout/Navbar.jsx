import { useAuth } from "../auth/AuthContext"
import { Link } from "react-router";
import "../design/Navbar.css";
//This was SO annoying. getting the syntax right in the token section was //pain.
/** Navbar with site navigation links */
export default function Navbar() {
  const { token, logout } = useAuth();
  return (
    <header>
      <p>Lincoln's Library</p>
      <nav>
        <Link to="/">Books</Link>
        {token ? (
            <>
            <Link to="/account">Account</Link>
            <a onClick={() => logout()}>Log out</a>
            </>
        ) : (
          <>
            <Link to="register">Register</Link>
            <Link to="login">Login</Link>
          </>
        )}
      </nav>
    </header>
  );
}
