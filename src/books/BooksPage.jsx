import { useState, useEffect } from "react";

export default function BooksPage() {
  // state variable to hold array of books

  const [books, setBooks] = useState([]);

  // useEffect to fetch the books as soon as this page loads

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

        // The new API returns the array directly, so we pass 'result' straight into state!
        setBooks(result);
      } catch (error) {
        console.error("Failed to fetch books:", error);
      }
    }
    fetchBooks();
  }, []);

  // empty dependecy array = run once

  return (
    <div className="books-container">
      <h2>Available Books</h2>
      <div className="books-list">
        {books.map((book) => (
          <div key={book.id} className="book-card">
            <h3>{book.title}</h3>
            <p>Author: {book.author}</p>
            <img
              src={book.coverimage}
              alt={book.title}
              style={{ width: "100px" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
