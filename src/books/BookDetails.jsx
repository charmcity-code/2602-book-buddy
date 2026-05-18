import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getBook, reserveBook } from "../api/books";
import { useAuth } from "../auth/useAuth";

export default function BookDetails() {
  const { bookId } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [book, setBook] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBook() {
      setError(null);

      try {
        const result = await getBook(bookId);
        setBook(result);
      } catch (err) {
        setError(err.message);
      }
    }

    fetchBook();
  }, [bookId]);

  async function handleReserve() {
    setError(null);

    try {
      await reserveBook(token, bookId);
      navigate("/account");
    } catch (err) {
      setError(err.message);
    }
  }

  if (error) return <p role="alert">{error}</p>;
  if (!book) return <p>Loading...</p>;

  return (
    <section className="book-detail">
      {book.coverimage && <img src={book.coverimage} alt={book.title} />}
      <div className="book-detail-info">
        <h1>{book.title}</h1>
        <p>{book.author}</p>
        <p>{book.description}</p>

        {token && (
          <button
            className="reserve-button"
            disabled={!book.available}
            onClick={handleReserve}
          >
            {book.available ? "Reserve this book!" : "Book is already reserved."}
          </button>
        )}
      </div>
    </section>
  );
}
