import { useParams } from "react-router";
import useQuery from "./api/useQuery";

export default function BookDetails() {
  const { id } = useParams();

  const { data: book, loading, error } = useQuery(`/books/${id}`, "book");
  if (loading || !book) return <p>Loading...</p>;
  if (error) return <p>WE ARE SORRY {error}</p>;

  return (
    <article>
      <h1>{book.title}</h1>
      <p>{book.author}</p>
      <p>{book.description}</p>
      <img src={book.coverImage} alt={book.title} />
    </article>
  );
}
