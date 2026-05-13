import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getBook } from "../api/books";
import { useAuth } from "../auth/AuthContext";
/** useParams is a hook that looks at the current url and hands back the dynamic parts., this is how *we will be able to identify which book we are on. That will display in the URL. And that is how *we will be able to navigate to a specific book rather than the entire list of activities.
 * */
export default function BookPage() {
    const navigate = useNavigate();
//get the book ID
    const { id } = useParams()
// get token authentication
    const { token } = useAuth();
//store the book ID once it is fetched
    const [book, setbook] = useState(null)
//error state
const [error, setError] = useState(null);
//render sync book and get the data from the api
const syncBook = async () => {
//navigate bacj to book
const data = await getBook(id);
//set the current book to data from API
setbook(data);
};
useEffect(() => {
    syncBook();
}, [id]);

  return (
    <>
    {book && (
    <div>
    <h1>{book.title}</h1>
    <p>{book.author}</p>
    <p>{book.description}</p>
    <img src={book.coverimage}/>
    <button onClick={() => tryReserveBook(reservation.id)}>Reserve Book</button>
    </div>
  )}
  </>
  );
}