//component to show the base book page with all books
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getBooks } from "../api/books";

export default function BookList() {
  /* Adding the functionality of spreading the pages across multiple pages to have a cleaner more accessible feel.
   */
  const [books, setBooks] = useState([]);
  const [currentPage, setcurrentPage] = useState(1);
  useEffect(() => {
    async function fetchBooks() {
      const data = await getBooks();
      setBooks(data);
    }
    fetchBooks();
  }, []);
  const cardCatalog = books.slice((currentPage - 1) * 3, currentPage * 3);
  return (
    <div>
      <div className="book-grid">
        {/* switching to div and article for accessibility purposes */}
        {cardCatalog.map((book) => (
          <article key={book.id} className="book-info">
            <Link to={`/books/${book.id}`}>Details</Link>
            <p>{book.title}</p>
            <p>{book.author}</p>
            <img src={book.coverimage} alt={book.title} />
          </article>
        ))}
      </div>
      <div className="buttonCard">
        <button
          onClick={() => setcurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous page
        </button>
        {/*These buttons will call my use state for the pages and update what is on the page when the pages are cycled through. It will also display previous and next buttons and those buttons will be disabled at the start and end accordingly.          */}
        <button
          onClick={() => setcurrentPage(currentPage + 1)}
          disabled={currentPage * 3 >= books.length}
        >
          Next page
        </button>
      </div>
    </div>
  );
}
