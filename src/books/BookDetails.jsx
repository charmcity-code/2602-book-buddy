import { useState } from "react";
import { getBook } from "../api/Books";
import { useParams } from "react-router";
import { useEffect } from "react";
import { useAuth } from "../auth/AuthContext";
import { addReservation } from "../api/Reservations";
import { useNavigate } from "react-router";

export default function BookDetails() {
  const [book, setBook] = useState(null);
  const { id } = useParams();
  const { token } = useAuth;

  const syncBook = async () => {
    const data = await getBook(id);
    setBook(data);
  };

  useEffect(() => {
    syncBook();
  }, [id]);

  if (!book) return <p>Book not found</p>;
  return (
    <>
      <figure>
        <img src={`${book.coverimage}`} alt={`Cover image for ${book.title}`} />
      </figure>
      <div>
        <h2>{book.title}</h2>
        <p>{book.author}</p>
        <p>{book.description}</p>
        <ReserveBook book={book} />
      </div>
    </>
  );
}

function ReserveBook({ book }) {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const tryAddReservation = async () => {
    setError(null);

    try {
      await addReservation(token, book.id);
      navigate("/account");
    } catch (e) {
      setError(e.message);
    }
  };

  if (!book.available)
    return <button disabled>This book is already checked out.</button>;

  return (
    <>
      <button onClick={tryAddReservation}>Reserve this book</button>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
