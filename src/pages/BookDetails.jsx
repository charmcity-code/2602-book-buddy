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
    const isSuccess =
      res.success === true ||
      res.message === "Book reserved successfully" ||
      res.bookId ||
      res.id;

    if (isSuccess) {
      setMessage("Book reserved!");
      setBook({ ...book, available: false });
    } else {
      setMessage(res.message || "Could not reserve book.");
    }
  }
  if (!book) return <div>Loading...</div>;

  return (
    <div className="details-page">
      <h2>{book.title}</h2>
      <p className="author">{book.author}</p>
      <p className="description">{book.description}</p>
      <p className="status">Status: {book.available ? "Available" : "Reserved"}</p>
      {token && (
        <button
          className="reserve-btn"
          disabled={!book.available}
          onClick={handleReserve}
        >
          Reserve
        </button>
      )}
      {message && <p className="message">{message}</p>}
    </div>
  );
}