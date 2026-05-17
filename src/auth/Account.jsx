import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getMe } from "../api/auth";
import { returnBook } from "../api/books";
import { useAuth } from "./AuthContext";

export default function Account() {
  const { token } = useAuth();
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const syncUser = async () => {
    const data = await getMe(token);
    console.log(data.reservations);
    setUser(data);
  };

  useEffect(() => {
    if (token) syncUser();
  }, [token]);

  const tryReturn = async (id) => {
    try {
      await returnBook(token, id);
      await syncUser(); 
    } catch (e) {
      setError(e.message);
    }
  };

  if (!token) return (
    <>
      <p>Please <Link to="/register">register</Link> or <Link to="/login">log in</Link>.</p>
    </>
  );

  if (!user) return <p>Loading...</p>;

  return (
    <article>
      <h1>{user.firstname} {user.lastname}</h1>
      <p>{user.email}</p>
      <h2>Your reservations</h2>
      <ul>
        {user.reservations.map((book) => (
          <li key={book.id}>
            {book.title}
            <button onClick={() => tryReturn(book.id)}>Return</button>
          </li>
        ))}
      </ul>
      {error && <p role="alert">{error}</p>}
    </article>
  );
}