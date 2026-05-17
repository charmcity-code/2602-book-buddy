import { useState, useEffect } from "react";
import { getBooks } from "../api/books";

import BookList from "./BookList";


export default function BooksPage() {
  const [books, setBooks] = useState([]);

useEffect(() => {
    async function syncBooks() {
      const data = await getBooks();
      setBooks(data);
    }
    syncBooks();
  }, []);

  return (
    <>
      <h1>Catalog</h1>
      <BookList books={books} />
    </>
  );
}