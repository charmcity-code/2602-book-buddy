import { useState } from "react";
import { getBooks } from "../api/Books";
import { useEffect } from "react";
import BookList from "./BookList";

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
      <h1>Catalog</h1>
      <BookList books={books} />
    </>
  );
}
