import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getBook } from "../api/books";
import { useAuth } from "../auth/AuthContext";
import { reserveBook } from "../api/reservations";
/** useParams is a hook that looks at the current url and hands back the dynamic parts., this is how *we will be able to identify which book we are on. That will display in the URL. And that is how *we will be able to navigate to a specific book rather than the entire list of activities. I want to come back and add redirect to login and display the reserved book again. 
 * */
export default function BookPage() {
  const { id } = useParams();
  const { token } = useAuth();
  const [book, setbook] = useState(null);
  const [error, setError] = useState(null);

  const syncBook = async () => {
    const data = await getBook(id);
    setbook(data);
  };

  const tryReserveBook = async (bookId) => {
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
    <>
      {book && (
        <div>
          <h1>{book.title}</h1>
          <p>{book.author}</p>
          <p>{book.description}</p>
          <img src={book.coverimage} />
          {error && <p>{error}</p>}
          {token ? (
            <button
              onClick={() => tryReserveBook(book.id)}
              disabled={!book.available}
            >
              Reserve Book
            </button>
          ) : (
            <p>
              Please <Link to="/login">login</Link> to reserve this book.
            </p>
          )}
        </div>
      )}
    </>
  );
}
