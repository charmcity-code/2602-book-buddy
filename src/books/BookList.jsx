import { Link } from "react-router";

export default function BookList({ books }) {
  if (!Array.isArray(books)) {
    return <p>Could not load activities.</p>;
  }

  return (
    <ul>
      {books.map((book) => (
        <li key={book.id}>
          <Link to={`/books/${book.id}`}>{book.title}</Link>
        </li>
      ))}
    </ul>
  );
}
