import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

function Account({ token }) {
  const [user, setUser] = useState(null);
  const [reservations, setReservations] = useState([]);
  const navigate = useNavigate();

  async function fetchUser() {
    try {
      const response = await fetch(API + "/users/me", {
        headers: { Authorization: "Bearer " + token },
      });
      const data = await response.json();
      setUser(data);
    } catch (e) {
      console.error("Fetch user error:", e);
    }
  }

  async function fetchReservations() {
    try {
      const response = await fetch(API + "/reservations", {
        headers: { Authorization: "Bearer " + token },
      });
      const data = await response.json();
      if (Array.isArray(data)) {
        setReservations(data);
      }
    } catch (e) {
      console.error("Fetch reservations error:", e);
    }
  }

  useEffect(() => {
    if (!token) return;
    fetchUser();
    fetchReservations();
  }, [token]);

  async function returnBook(reservationId) {
    try {
      await fetch(API + "/reservations/" + reservationId, {
        method: "DELETE",
        headers: { Authorization: "Bearer " + token },
      });
      fetchReservations();
    } catch (e) {
      console.error("Return error:", e);
    }
  }

  if (!token) {
    return (
      <div
        style={{
          maxWidth: "600px",
          margin: "3rem auto",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <h2 style={{ marginBottom: "1rem" }}>You are not logged in</h2>
        <button
          onClick={() => navigate("/login")}
          style={{
            background: "#c8882a",
            color: "white",
            border: "none",
            padding: "0.6rem 1.4rem",
            borderRadius: "6px",
            cursor: "pointer",
            marginRight: "0.5rem",
          }}
        >
          Sign In
        </button>
        <button
          onClick={() => navigate("/register")}
          style={{
            background: "none",
            border: "1px solid #c8882a",
            color: "#c8882a",
            padding: "0.6rem 1.4rem",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Register
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "2rem" }}>
      {user && (
        <div
          style={{
            background: "#1a1410",
            color: "white",
            padding: "1.5rem 2rem",
            borderRadius: "12px",
            marginBottom: "2rem",
          }}
        >
          <h2 style={{ marginBottom: "0.25rem" }}>
            {user.firstname} {user.lastname}
          </h2>
          <p style={{ color: "#c8c0b0", fontSize: "0.875rem" }}>{user.email}</p>
        </div>
      )}

      <h3 style={{ marginBottom: "1rem" }}>My Reservations</h3>

      {reservations.length === 0 && (
        <p style={{ color: "#777" }}>
          No reservations yet.{" "}
          <span
            onClick={() => navigate("/books")}
            style={{
              color: "blue",
              cursor: "pointer",
              textDecoration: "underline",
            }}
          >
            Browse the catalog.
          </span>
        </p>
      )}

      {reservations.map((reservation) => (
        <div
          key={reservation.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            background: "white",
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "1rem",
            marginBottom: "0.75rem",
          }}
        >
          <img
            src={reservation.coverimage}
            alt={reservation.title}
            style={{
              width: "48px",
              aspectRatio: "2/3",
              objectFit: "cover",
              borderRadius: "4px",
            }}
          />
          <div style={{ flex: 1 }}>
            <strong style={{ display: "block", fontSize: "0.9rem" }}>
              {reservation.title}
            </strong>
            <span style={{ fontSize: "0.8rem", color: "#777" }}>
              {reservation.author}
            </span>
          </div>
          <button
            onClick={() => returnBook(reservation.id)}
            style={{
              background: "#b03a2e",
              color: "white",
              border: "none",
              padding: "0.4rem 0.9rem",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "0.8rem",
            }}
          >
            Return
          </button>
        </div>
      ))}
    </div>
  );
}

export default Account;
