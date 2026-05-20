import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  async function fetchAllBooks() {
    try {
      const response = await fetch(API + "/books");
      const data = await response.json();
      setBooks(data);
    } catch (e) {
      console.error("Fetch books error:", e);
    }
  }

  useEffect(() => {
    fetchAllBooks();
  }, []);

  const filtered = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "2rem" }}>
      <h1>All Books</h1>

      <input
        placeholder="Search by title or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "0.6rem 1rem",
          width: "300px",
          marginBottom: "1.5rem",
          border: "1px solid #ccc",
          borderRadius: "6px",
          marginTop: "1rem",
          display: "block",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {filtered.map((book) => (
          <div
            key={book.id}
            onClick={() => navigate("/books/" + book.id)}
            style={{
              background: "white",
              borderRadius: "8px",
              overflow: "hidden",
              cursor: "pointer",
              border: "1px solid #ddd",
            }}
          >
            <img
              src={book.coverimage}
              alt={book.title}
              style={{ width: "100%", aspectRatio: "2/3", objectFit: "cover" }}
            />
            <div style={{ padding: "0.75rem" }}>
              <h3 style={{ fontSize: "0.9rem", marginBottom: "0.2rem" }}>
                {book.title}
              </h3>
              <p style={{ fontSize: "0.8rem", color: "#777" }}>{book.author}</p>
              <span
                style={{
                  fontSize: "0.75rem",
                  color: book.available ? "green" : "red",
                }}
              >
                {book.available ? "Available" : "Checked out"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Books;
