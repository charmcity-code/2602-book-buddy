import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <div className="book-card">
      <div className="book-info">
        <h2>{book.title}</h2>
        <h4>{book.author}</h4>
        <h4>{book.available ? "Available" : "Reserved"}</h4>

        <Link to={`/books/${book.id}`} className="view-details-btn">
          View Details
        </Link>
      </div>

      {book.coverimage && (
        <img
          src={book.coverimage}
          alt={book.title}
          className="book-image"
        />
      )}
    </div>
  );
}