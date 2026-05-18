import { useState, useEffect } from "react";
import { getBooks } from "../api/books";

import BookList from "./BookList";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const syncBooks = async () => {
    setError(null);
    setLoading(true);

    try {
      const data = await getBooks();
      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    syncBooks();
  }, []);

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <>
      <h1>Catalog</h1>
      <form
        className="search-form"
        onSubmit={(event) => event.preventDefault()}
      >
        <input
          aria-label="Search for a book"
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search for a book..."
          type="search"
          value={searchTerm}
        />
        <button type="submit">Search</button>
      </form>
      {error && <p role="alert">{error}</p>}
      {loading ? <p>Loading books...</p> : <BookList books={filteredBooks} />}
    </>
  );
}
