import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { reserveBook, getBook } from "../api/books";
import { useAuth } from "../auth/AuthContext";

export default function BookDetails() {
  const { token } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const syncBook = async () => {
      const data = await getBook(id);
      console.log(data);
      setBook(data);
    };
    syncBook();
  }, [id]);

  const tryReserve = async () => {
    try {
      await reserveBook(token, book.id);
      navigate("/account");
    } catch (e) {
      setError(e.message);
    }
  };

  if (!book) return <p>Loading...</p>;

  return (
    <article>
      <h1>{book.title}</h1>
      <p>by {book.author}</p>
      <p>{book.description}</p>
      <img src={book.coverimage} alt={book.title} />
      {token && (
        <button 
        onClick={tryReserve} 
        disabled={!book.available}
        className={book.available ? "available" : "unavailable"}>
        {book.available ? "✦ Reserve" : "✦ Unavailable"}
        </button>)}
        {error && <p role="alert">{error}</p>}
    </article>
  );

  
}

