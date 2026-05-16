//component to show the base book page with all books
import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { useAuth } from "../auth/AuthContext";
import { reserveBook } from "../api/reservations";
import { getBooks } from "../api/books";
import "../design/BookList.css";

export default function BookList() {
  /* Adding the functionality of spreading the pages across multiple pages to have a cleaner more accessible feel.
   */
  const { token } = useAuth();
  //location to save where we are for the redirect
  const location = useLocation();
  // navigate link
  const navigate = useNavigate();
  //variable to hold the selected book for the confirm message
  const [selectedBook, setselectedBook] = useState();
  // search bar state
  const [searchTerm, setsearchTerm] = useState("");
  // sorting hat!
  const [sortBy, setsortBy] = useState();
  // confirm message
  const [showConfirm, setShowConfirm] = useState(false);
  // error state
  const [error, setError] = useState(null);
  // books state for array
  const [books, setBooks] = useState([]);
  // page flipping state
  const [currentPage, setcurrentPage] = useState(1);

  /* reacts location feature will enable me to do the redirect to login that I wanted. I had Claude teach me how to add this functionality. I am trying to incorporate more UX features. Exploring what is possible and stretching my brain a bit. ran into an issue with this reserve button logic I am trying to deal with. had to go back and add the book id to the reserve so when the redirect happens we actually get the right book.
   */
  const tryReserveBook = async (bookId) => {
    if (!token) {
      navigate("/login", { state: { from: location } });
      return;
    }
    setShowConfirm(true);
    setselectedBook(bookId);
  };
  const confirmReservation = async (bookId) => {
    try {
      await reserveBook(token, bookId);
      setShowConfirm(false);
      fetchBooks();
    } catch (e) {
      setError(e.message);
    }
  };

  async function fetchBooks() {
    const data = await getBooks();
    setBooks(data);
  }
  useEffect(() => {
    fetchBooks();
  }, []);
  const filteredBooks = books.filter(
    (book) =>
      book.title.includes(searchTerm) || book.author.includes(searchTerm),
  );
  const cardCatalog = filteredBooks.slice(
    (currentPage - 1) * 3,
    currentPage * 3,
  );
  return (
    <div>
      <input
        type="text"
        placeholder="Search by title or author..."
        value={searchTerm}
        onChange={(e) => setsearchTerm(e.target.value)}
      />
      <div className="book-grid">
        {cardCatalog.map((book) => (
          <article key={book.id} className="book-info">
            <p>Title: {book.title}</p>
            <p>Author: {book.author}</p>
            <Link to={`/books/${book.id}`}>Details</Link>
            <button
              onClick={() => tryReserveBook(book.id)}
              disabled={!book.available}
            >
              {book.available ? "Reserve Book" : "Currently Reserved"}
            </button>
            <img
              src={book.coverimage}
              alt={book.title}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/bookCover.png";
              }}
            />
          </article>
        ))}
      </div>

      {showConfirm && (
        <div className="confirm-popup">
          <p>Are you sure you want to reserve this book?</p>
          <button onClick={() => confirmReservation(selectedBook)}>
            Confirm
          </button>
          <button onClick={() => setShowConfirm(false)}>Cancel</button>
        </div>
      )}

      <div className="buttonCard">
        <button
          onClick={() => setcurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous page
        </button>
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
