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
    <div className="book-grid">
{/* switching to div and article for accessibility purposes */}
      {books.map((book) => (
    <article key={book.id}>
    <Link to={`/books/${book.id}`}>{book.title}</Link>
      <p>{book.author}</p>
      <p>{book.description}</p>
      <img src={book.coverimage} alt={book.title} />
      </article>
      ))}
       </div>
  );

}