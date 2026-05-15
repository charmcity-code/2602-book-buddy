import { useAuth } from "../auth/AuthContext";
import { NavLink } from "react-router";

export default function Navbar() {
  const { token, logout } = useAuth;
  return (
    <header>
      <p>Book Buddy</p>
      <nav>
        <NavLink to="/books">Books</NavLink>
        {token ? (
          <>
            <NavLink to="/account">Account</NavLink>
            <a onClick={() => logout()}>Log Out</a>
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
