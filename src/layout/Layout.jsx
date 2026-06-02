import { Link, Outlet, useNavigate } from "react-router-dom";

export default function Layout() {
  const navigate = useNavigate();

  // check if token exists to determine if we are logged in
  const isLoggedIn = !!localStorage.getItem("token");

  function handleNavbarLogout() {
    localStorage.removeItem("token"); // clear token
    navigate("/login"); // kick back to login
  }

  return (
    <div className="app-layout">
      <nav
        className="navbar"
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "1rem",
          background: "#333",
          color: "#fff",
        }}
      >
        <div className="nav-logo">
          <Link
            to="/"
            style={{
              color: "#fff",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: "1.2rem",
            }}
          >
            📚 Book Buddy
          </Link>
        </div>

        <div className="nav-links" style={{ display: "flex", gap: "15px" }}>
          <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
            Home
          </Link>

          {isLoggedIn ? (
            <>
              <Link
                to="/account"
                style={{ color: "#fff", textDecoration: "none" }}
              >
                My Account
              </Link>
              <button
                onClick={handleNavbarLogout}
                style={{
                  background: "none",
                  border: "none",
                  color: "#ff6b6b",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontSize: "1rem",
                }}
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                style={{ color: "#fff", textDecoration: "none" }}
              >
                Log In
              </Link>
              <Link
                to="/register"
                style={{ color: "#fff", textDecoration: "none" }}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>

      <main className="main-content" style={{ padding: "2rem" }}>
        <Outlet />
      </main>
    </div>
  );
}
