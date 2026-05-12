import { Link } from "react-router";

export default function BookList({ books }) {
  if (!Array.isArray(books)) {
    return <p>Could not load books.</p>;
  }

  return (
    <ul className="book-grid">
      {books.map((book) => (
        <li className="book-card" key={book.id}>
          {book.coverimage && <img src={book.coverimage} alt={book.title} />}
          <div>
            <h2>
              <Link to={`/books/${book.id}`}>{book.title}</Link>
            </h2>
            <p>{book.author}</p>
            <p>{book.available ? "Available" : "Reserved"}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
