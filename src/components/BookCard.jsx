import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "1rem", margin: "1rem" }}>
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>Status: {book.available ? "Available" : "Reserved"}</p>
      <Link to={`/books/${book.id}`}>View Details</Link>
    </div>
  );
}
