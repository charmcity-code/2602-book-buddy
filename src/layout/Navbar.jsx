import { useAuth } from "../auth/AuthContext";
import { NavLink } from "react-router";

export default function Navbar() {
  const { token, logout } = useAuth();
  return (
    <header id="navbar">
      <p>Book Buddy</p>
      <nav>
        <NavLink to="/">Books</NavLink>
        {token ? (
          <>
            <NavLink to="/account">Account</NavLink>
            <NavLink to="/" onClick={() => logout()}>
              Log Out
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/login">Log In</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
