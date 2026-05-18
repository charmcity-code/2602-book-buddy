import { useEffect, useState } from "react";
import { getBooks } from "../api";
import BookCard from "../components/Book";

export default function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    getBooks().then(setBooks);
  }, []);

  return (
    <div className="book-list-page">
      <h2 className="page-title">All Books</h2>

      <div className="book-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}