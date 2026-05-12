import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { getBook, reserveBook } from "../api";
import { AuthContext } from "../context/AuthContext";

export default function BookDetails() {
  const { id } = useParams();
  const { token } = useContext(AuthContext);
  const [book, setBook] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getBook(id).then(setBook);
  }, [id]);

  async function handleReserve() {
    if (!token) return;

    const res = await reserveBook(Number(id), token);
    console.log("RESERVE RESPONSE:", res);

    if (res.success || res.message === "Book reserved successfully") {
      setMessage("Book reserved!");
      setBook({ ...book, available: false });
    } else {
      setMessage(res.message || "Could not reserve book.");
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

      {message && <p>{message}</p>}
    </div>
  );
}
