import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { getBook, reserveBook } from "../api";
import { AuthContext } from "../context/AuthContext";

export default function BookDetails() {
  const { id } = useParams();
  const { token } = useContext(AuthContext);
  const [book, setBook] = useState(null);

  useEffect(() => {
    getBook(id).then(setBook);
  }, [id]);

  async function handleReserve() {
    const res = await reserveBook(id, token);
    if (res.success) {
      setBook({ ...book, available: false });
    }
  }

  if (!book) return <div>Loading...</div>;

  return (
    <div>
      <h2>{book.title}</h2>
      <p>{book.author}</p>
      <p>{book.description}</p>
      <p>Status: {book.available ? "Available" : "Reserved"}</p>

      {token && (
        <button disabled={!book.available} onClick={handleReserve}>
          Reserve
        </button>
      )}
    </div>
  );
}
