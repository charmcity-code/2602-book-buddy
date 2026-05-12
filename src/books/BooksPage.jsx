import { useState, useEffect } from "react";
import { getBooks } from "../api/books";

import BookList from "./BookList";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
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

  return (
    <>
      <h1>Library Catalog</h1>
      {error && <p role="alert">{error}</p>}
      {loading ? <p>Loading books...</p> : <BookList books={books} />}
    </>
  );
}
