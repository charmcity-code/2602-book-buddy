import { Link } from "react-router";

export default function BookList({ books }) {
  return (
    <ul id="books">
      {books.map((book) => (
        <BookListItem key={book.id} book={book} />
      ))}
    </ul>
  );
}

function BookListItem({ book }) {
  return (
    <li className="book">
      <figure>
        <img src={`${book.coverimage}`} alt={`Cover image for ${book.title}`} />
      </figure>
      <div>
        <Link to={`/books/${book.id}`}>
          <h2>{book.title}</h2>
        </Link>
        <p>{book.author}</p>
        <p>{book.description}</p>
      </div>
    </li>
  );
}
