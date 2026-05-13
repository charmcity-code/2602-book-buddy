//component to show the base book page with all books
import { reserveBook } from "../api/reservations";
import { useAuth } from "../auth/AuthContext";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getBooks } from "../api/books";


export default function BookList() {

    const [books, setBooks] = useState([]);
useEffect(() => {
  async function fetchBooks() {
    const data = await getBooks();
    setBooks(data);
  }
  fetchBooks();
}, []);
return (
    <ul>
      {books.map((book) => (
    <li key={book.id}>
        <Link to={`/books/${book.id}`}>{book.title}</Link>
        </li>

      ))}
    </ul>
  );

}