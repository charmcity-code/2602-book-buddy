import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  // check if user is logged in by looking for token
  const token = localStorage.getItem("token");

  // fetch book details
  useEffect(() => {
    async function fetchBookSingle() {
      try {
        const response = await fetch(
          `https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/books/${id}`,
          {
            headers: {
              "Content-Type": "application/json",
            },
          },
        );
        const result = await response.json();
        setBook(result.book || result);
      } catch (err) {
        console.error("Failed to fetch book details:", err);
      }
    }
    fetchBookSingle();
  }, [id]);

  // handle borrowing or returning a book
  async function handleReservation(shouldBorrow) {
    setError(null);
    setMessage(null);

    if (!token) {
      setError("You must be logged in to reserve a book.");
      return;
    }

    try {
      const response = await fetch(
        `https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/books/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            // pass token so API knows which user is borrowing book
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            // if shouldBorrow is true, set available to false
            available: !shouldBorrow,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Reservation status update failed.");
      }

      // update local book state with updated book from the API
      setBook(result.book || result);
      setMessage(
        shouldBorrow
          ? "Book successfully borrowed!"
          : "Book successfully returned!",
      );
    } catch (err) {
      setError(err.message);
    }
  }

  if (!book) {
    return <h2>Loading book details...</h2>;
  }

  return (
    <div className="book-detail-container">
      <Link to="/" className="back-link">
        ← Back to All Books
      </Link>

      <div className="book-detail-card">
        <div className="book-detail-left">
          <img src={book.coverimage} alt={book.title} />
        </div>

        <div className="book-detail-right">
          <h2>{book.title}</h2>
          <h3>By {book.author}</h3>

          <p className="description">
            <strong>Description:</strong> {book.description}
          </p>

          <p className="status">
            <strong>Status:</strong>{" "}
            <span style={{ color: book.available ? "#6a7f6a" : "#bd6b6b" }}>
              {book.available ? "Available to Borrow" : "Checked Out"}
            </span>
          </p>

          {error && <p style={{ color: "#bd6b6b" }}>{error}</p>}
          {message && <p style={{ color: "#6a7f6a" }}>{message}</p>}

          <div style={{ marginTop: "1rem" }}>
            {token ? (
              book.available ? (
                <button
                  onClick={() => handleReservation(true)}
                  className="action-btn borrow-btn"
                >
                  Borrow This Book
                </button>
              ) : (
                <button
                  onClick={() => handleReservation(false)}
                  className="action-btn return-btn"
                >
                  Return This Book
                </button>
              )
            ) : (
              <p className="login-notice">
                Please{" "}
                <Link
                  to="/login"
                  style={{ color: "#6a7f6a", fontWeight: "600" }}
                >
                  log in
                </Link>{" "}
                to borrow this book.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
