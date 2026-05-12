import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p className="status">
        {book.available ? "Available" : "Reserved"}
      </p>

      <Link to={`/books/${book.id}`} className="view-details-btn">
        View Details
      </Link>
    </div>
  );
}
