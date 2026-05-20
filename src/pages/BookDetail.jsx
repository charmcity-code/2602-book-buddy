import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

function BookDetail({ token }) {
  const [book, setBook] = useState(null);
  const [message, setMessage] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();

  async function fetchSingleBook() {
    try {
      const response = await fetch(API + "/books/" + id);
      const data = await response.json();
      setBook(data);
    } catch (e) {
      console.error("Fetch book error:", e);
    }
  }

  useEffect(() => {
    fetchSingleBook();
  }, [id]);

  async function reserveBook() {
    try {
      await fetch(API + "/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ bookId: book.id }),
      });
      setMessage("Book reserved successfully!");
      fetchSingleBook();
    } catch (e) {
      console.error("Reserve error:", e);
    }
  }

  if (!book) {
    return <p style={{ padding: "2rem" }}>Loading...</p>;
  }

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "2rem" }}>
      <button
        onClick={() => navigate("/books")}
        style={{
          background: "none",
          border: "none",
          color: "#c8882a",
          cursor: "pointer",
          marginBottom: "1.5rem",
          fontSize: "0.9rem",
        }}
      >
        ← Back to catalog
      </button>

      {message && (
        <p style={{ color: "green", marginBottom: "1rem" }}>{message}</p>
      )}

      <div style={{ display: "flex", gap: "2rem" }}>
        <img
          src={book.coverimage}
          alt={book.title}
          style={{ width: "200px", borderRadius: "8px", flexShrink: 0 }}
        />

        <div>
          <h1 style={{ marginBottom: "0.3rem" }}>{book.title}</h1>
          <p style={{ color: "#777", marginBottom: "1rem" }}>
            by {book.author}
          </p>
          <p style={{ lineHeight: "1.7", marginBottom: "1rem" }}>
            {book.description}
          </p>

          <p style={{ marginBottom: "1rem" }}>
            <span
              style={{
                color: book.available ? "green" : "red",
                fontWeight: "bold",
              }}
            >
              {book.available ? "Available" : "Checked out"}
            </span>
          </p>

          {!token && (
            <p>
              <span
                onClick={() => navigate("/login")}
                style={{
                  color: "blue",
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
              >
                Sign in
              </span>{" "}
              to reserve this book.
            </p>
          )}

          {token && book.available && (
            <button
              onClick={reserveBook}
              style={{
                background: "#c8882a",
                color: "white",
                border: "none",
                padding: "0.6rem 1.4rem",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              Reserve This Book
            </button>
          )}

          {token && !book.available && (
            <button
              disabled
              style={{
                background: "#ccc",
                color: "white",
                border: "none",
                padding: "0.6rem 1.4rem",
                borderRadius: "6px",
                cursor: "not-allowed",
                fontSize: "0.9rem",
              }}
            >
              Not Available
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookDetail;
