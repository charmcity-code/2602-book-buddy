import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function BooksPage() {
  // state variable to hold array of books
  const [books, setBooks] = useState([]);

  // useEffect to fetch books as soon as page loads
  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await fetch(
          "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/books",
          {
            headers: {
              "Content-Type": "application/json",
            },
          },
        );
        const result = await response.json();
        setBooks(result);
      } catch (error) {
        console.error("Failed to fetch books:", error);
      }
    }
    fetchBooks();
  }, []);

  return (
    <div className="books-container">
      <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
        Available Books
      </h2>

      <div className="books-grid">
        {books.map((book) => (
          <div key={book.id} className="book-card">
            <div>
              <h3>{book.title}</h3>
              <p>Author: {book.author}</p>
              {book.coverimage && (
                <img
                  src={book.coverimage}
                  alt={book.title}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "contain",
                    marginBottom: "1rem",
                    borderRadius: "6px",
                  }}
                />
              )}
            </div>
            <Link to={`/books/${book.id}`} className="view-details-btn">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
