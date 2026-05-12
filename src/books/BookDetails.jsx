import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getBook, deleteBook } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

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

  async function handleDelete() {
    setError(null);

    try {
      await deleteBook(token, bookId);
      navigate("/reservations");
    } catch (err) {
      setError(err.message);
    }
  }

  if (error) return <p role="alert">{error}</p>;
  if (!activity) return <p>Loading...</p>;

  return (
    <section>
      <h1>{book.title}</h1>
      <p>{book.author}</p>
      <p>{book.description}</p>

      {token && <button onClick={handleDelete}>Reserve Book</button>}
    </section>
  );
}
