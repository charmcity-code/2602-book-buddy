import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAccount, getReservations, returnBook } from "../api/books";
import { useAuth } from "./useAuth";

export default function Account() {
  const { token, user } = useAuth();
  const [account, setAccount] = useState(user);
  const [reservations, setReservations] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    if (!token) return;

    async function loadAccount() {
      setError(null);
      setLoading(true);

      try {
        const [accountData, reservationData] = await Promise.all([
          getAccount(token),
          getReservations(token),
        ]);
        setAccount(accountData);
        setReservations(reservationData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadAccount();
  }, [token]);

  async function handleReturn(reservationId) {
    setError(null);

    try {
      await returnBook(token, reservationId);
      setReservations((current) =>
        current.filter((reservation) => reservation.id !== reservationId),
      );
    } catch (err) {
      setError(err.message);
    }
  }

  if (!token) {
    return (
      <section>
        <h1>Account</h1>
        <p>Please log in or register to view your profile and reserved books.</p>
        <div className="actions">
          <Link className="button" to="/login">Log in</Link>
          <Link className="button secondary" to="/register">Register</Link>
        </div>
      </section>
    );
  }

  if (loading) return <p>Loading your account...</p>;

  return (
    <section>
      <h1>Welcome, {account?.firstname || "reader"}!</h1>
      {error && <p role="alert">{error}</p>}

      <p>Your email on file with us is {account?.email}.</p>

      <h2>Your reservations</h2>
      {reservations.length === 0 ? (
        <p>
          You have not reserved any books yet. Browse our{" "}
          <Link to="/books">catalog</Link>!
        </p>
      ) : (
        <ul className="catalog-list">
          {reservations.map((book) => (
            <li className="catalog-book" key={book.id}>
              <img src={book.coverimage} alt={`Cover image of ${book.title}`} />
              <div className="catalog-book-info">
                <h3>{book.title}</h3>
                <p className="author">{book.author}</p>
                <button onClick={() => handleReturn(book.id)}>Return Book</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
