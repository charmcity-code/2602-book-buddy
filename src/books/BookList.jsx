import { Link } from "react-router";

export default function BookList({ books }) {
  if (!Array.isArray(books)) {
    return <p>Could not load books.</p>;
  }

  if (books.length === 0) {
    return <p>No books match your search.</p>;
  }

  return (
    <ul className="catalog-list">
      {books.map((book) => (
        <li className="catalog-book" key={book.id}>
          <img src={book.coverimage} alt={`Cover image of ${book.title}`} />
          <div className="catalog-book-info">
            <h2>
              <Link to={`/books/${book.id}`}>{book.title}</Link>
            </h2>
            <p className="author">{book.author}</p>
            <p>{book.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
