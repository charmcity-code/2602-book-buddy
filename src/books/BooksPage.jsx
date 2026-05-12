import { useState, useEffect } from "react";
import { getBooks } from "../api/books";

import BookList from "./BookList";
import BookForm from "./BookForm";

export default function BooksPage() {
  const [books, setBooks] = useState([]);

  const syncBooks = async () => {
    const data = await getBooks();
    setBooks(data);
  };

  useEffect(() => {
    syncBooks();
  }, []);

  return (
    <>
      <h1>Books</h1>
      <BookList activities={books} />
      <BookForm syncActivities={syncBooks} />
    </>
  );
}
