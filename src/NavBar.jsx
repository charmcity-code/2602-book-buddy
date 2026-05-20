import { Link } from "react-router-dom";

function NavBar({ token, onLogout }) {
  return (
    <nav
      style={{
        background: "#1a1410",
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Link
        to="/books"
        style={{
          color: "#c8882a",
          fontWeight: "bold",
          textDecoration: "none",
          fontSize: "1.2rem",
        }}
      >
        📚 Book Buddy
      </Link>

      <div>
        <Link
          to="/books"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "1rem",
          }}
        >
          Catalog
        </Link>

        {token ? (
          <>
            <Link
              to="/account"
              style={{
                color: "white",
                textDecoration: "none",
                marginRight: "1rem",
              }}
            >
              My Account
            </Link>
            <button
              onClick={onLogout}
              style={{
                background: "none",
                border: "1px solid #c8882a",
                color: "#c8882a",
                padding: "0.3rem 0.8rem",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              style={{
                color: "white",
                textDecoration: "none",
                marginRight: "1rem",
              }}
            >
              Sign In
            </Link>
            <Link
              to="/register"
              style={{ color: "#c8882a", textDecoration: "none" }}
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
