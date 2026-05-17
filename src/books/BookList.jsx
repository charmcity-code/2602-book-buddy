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
  const [selectedBook, setSelectedBook] = useState();
  // search bar state
  const [searchTerm, setSearchTerm] = useState("");
  // sorting hat!
  const [sortBy, setSortBy] = useState();
  // confirm message
  const [showConfirm, setShowConfirm] = useState(false);
  // error state
  const [error, setError] = useState(null);
  // books state for array
  const [books, setBooks] = useState([]);
  // page flipping state
  const [currentPage, setCurrentPage] = useState(1);
  // filter available books
  const [filterAvailable, setFilterAvailable] = useState("all");

  /* reacts location feature will enable me to do the redirect to login that I wanted. I had Claude teach me how to add this functionality. I am trying to incorporate more UX features. Exploring what is possible and stretching my brain a bit. ran into an issue with this reserve button logic I am trying to deal with. had to go back and add the book id to the reserve so when the redirect happens we actually get the right book.
   */
  const tryReserveBook = async (bookId) => {
    if (!token) {
      navigate("/login", { state: { from: { pathname: `/books/${bookId}` } } });
      return;
    }
    setShowConfirm(true);
    setSelectedBook(bookId);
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
{/*this has been a long few hours this morning going back and forth asking Claude how I can make this happen. I wanted to add the functionality to search for an     */}
  const filteredBooks = books.filter((book) => {
  const matchesSearch =
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesAvailability =
    filterAvailable === "all" ||
    (filterAvailable === "available" && book.available) ||
    (filterAvailable === "reserved" && !book.available);

  return matchesSearch && matchesAvailability;
});
  /* locale compare takes two strings alphabetically and comparees them. Like converting letters to integers. a negative number if a comes before b and positive if b comes before a and 0 if equal. Added for both author and title.
   */
  const sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sortBy === "title-az") return a.title.localeCompare(b.title);
    if (sortBy === "title-za") return b.title.localeCompare(a.title);
    if (sortBy === "author-az") return a.author.localeCompare(b.author);
    if (sortBy === "author-za") return b.author.localeCompare(a.author);
    return 0;
  });
  const cardCatalog = sortedBooks.slice((currentPage - 1) * 3, currentPage * 3);
return (
  <div>
    <div className="controls">
      <input
        type="text"
        placeholder="Search by title or author..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="">Sort by...</option>
        <option value="title-az">Title A-Z</option>
        <option value="title-za">Title Z-A</option>
        <option value="author-az">Author A-Z</option>
        <option value="author-za">Author Z-A</option>
      </select>
      <select value={filterAvailable} onChange={(e) => setFilterAvailable(e.target.value)}>
        <option value="all">All</option>
        <option value="available">Available Only</option>
        <option value="reserved">Reserved Only</option>
      </select>
    </div>

    <div className="book-grid">
      {cardCatalog.map((book) => (
        <article key={book.id} className="book-info">
          <img
            src={book.coverimage}
            alt={book.title}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/bookCover.png";
            }}
          />
          <div className="book-details">
            <h2>Title: {book.title}</h2>
            <p><strong>Author:</strong>  {book.author}</p>
            <div className="book-buttons">
              <Link to={`/books/${book.id}`}>Details</Link>
              <button
                onClick={() => tryReserveBook(book.id)}
                disabled={!book.available}
              >
                {book.available ? "Reserve Book" : "Currently Reserved"}
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
{/* confirmation button to reserve to help prevent accidental reservations */}
    {showConfirm && (
      <div className="confirm-popup">
        <p>Are you sure you want to reserve this book?</p>
        <button onClick={() => confirmReservation(selectedBook)}>Confirm</button>
        <button onClick={() => setShowConfirm(false)}>Cancel</button>
      </div>
    )}
{/* pagination for prev and next page and used logic to say 3 books per page */}
    <div className="buttonCard">
      <button
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous page
      </button>
      <button
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage * 3 >= books.length}
      >
        Next page
      </button>
    </div>
  </div>
);
}