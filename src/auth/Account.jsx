import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Account() {
  const [user, setUser] = useState(null);
  const [bookshelf, setBookshelf] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // fetch user profile and active reservations on load
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    async function fetchUserProfile() {
      try {
        const response = await fetch(
          "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/users/me",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to fetch account info");
        }

        setUser(result);

        // map to the API's reservations array
        if (result.reservations) {
          setBookshelf(result.reservations);
        } else if (result.books) {
          setBookshelf(result.books);
        } else {
          setBookshelf([]);
        }
      } catch (err) {
        setError(err.message);
      }
    }

    fetchUserProfile();
  }, [token, navigate]);

  // return book using DELETE endpoint
  async function handleReturnBook(reservationId) {
    try {
      const response = await fetch(
        `https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/reservations/${reservationId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error("Failed to return the book.");
      }

      // filter out the book so it vanishes from the screen
      setBookshelf((currentBooks) =>
        currentBooks.filter((book) => book.id !== reservationId),
      );
    } catch (err) {
      setError(err.message);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  if (error) {
    return <p style={{ color: "#bd6b6b", padding: "2rem" }}>Error: {error}</p>;
  }

  if (!user) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "3rem" }}>
        Loading your cozy profile...
      </h2>
    );
  }

  return (
    <div className="account-container">
      <div className="account-header">
        <div>
          <h2>Welcome Back, {user.firstname}!</h2>
          <p style={{ marginTop: "0.25rem" }}>
            <strong>Email:</strong> {user.email}
          </p>
        </div>
        <button onClick={handleLogout} className="logout-btn-dashboard">
          Log Out
        </button>
      </div>

      <div className="bookshelf-section">
        <h3>Your Personal Bookshelf</h3>

        {bookshelf.length === 0 ? (
          <p
            className="empty-shelf"
            style={{ fontStyle: "italic", color: "#6e645e", marginTop: "1rem" }}
          >
            Your bookshelf is currently empty. Go find a cozy book to borrow!
          </p>
        ) : (
          <div className="borrowed-books-list">
            {bookshelf.map((book) => (
              <div key={book.id} className="borrowed-book-card">
                <div className="borrowed-book-info">
                  {book.coverimage && (
                    <img
                      src={book.coverimage}
                      alt={book.title}
                      className="bookshelf-cover"
                    />
                  )}
                  <div className="borrowed-book-text">
                    <h4>{book.title}</h4>
                    <p>By {book.author}</p>
                  </div>
                </div>

                <button
                  onClick={() => handleReturnBook(book.id)}
                  className="return-btn"
                  style={{
                    width: "auto",
                    fontSize: "0.95rem",
                    padding: "10px 16px",
                  }}
                >
                  Return Book
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
