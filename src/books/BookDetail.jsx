import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router";
import { getBook } from "../api/books";
import { useAuth } from "../auth/AuthContext";
import { reserveBook } from "../api/reservations";
import "../design/Details.css";
/** useParams is a hook that looks at the current url and hands back the dynamic parts., this is how *we will be able to identify which book we are on. That will display in the URL. And that is how *we will be able to navigate to a specific book rather than the entire list of activities.
 * */
export default function BookPage() {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [book, setbook] = useState(null);
  const [error, setError] = useState(null);

  const syncBook = async () => {
    const data = await getBook(id);
    setbook(data);
  };
/* reacts location feature will enable me to do the redirect to login that I wanted. I had Claude teach me how to add this functionality. I am trying to incorporate more UX features. Exploring what is possible and stretching my brain a bit.
*/
  const tryReserveBook = async (bookId) => {
    if(!token) {
      navigate("/login", { state: { from:location } });
      return;
    }
    try {
      await reserveBook(token, bookId);
      syncBook();
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    syncBook();
  }, [id]);

  return (
    <div className="book-detail-container">
      {book && (
        <>
          <img src={book.coverimage} alt={book.title}
          onError={(e) => { e.target.onerror = null;
            e.target.src = "/bookCover.png";
          }}
          />
        <div className="book-detail-info">
          <h1><strong>Title:</strong> {book.title}</h1>
          <p><strong>Author:</strong> {book.author}</p>
          <p><strong>Description: </strong>{book.description}</p>
          {error && <p>{error}</p>}
{/*the button will be disabled if the book can't be reserved. but also show a message that it is currently reserved.  */}
          <button onClick={() => tryReserveBook(book.id)}
          disabled={!book.available}>
          {book.available ? "Reserve Book" : "Currently Reserved"}
          </button>
        </div>

        </>
      )}
    </div>
  );
}
