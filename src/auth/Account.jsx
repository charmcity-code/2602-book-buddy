import { useAuth } from "./AuthContext";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { returnBook } from "../api/reservations";
import "../design/Account.css";

export default function Account() {
  const { token, data, account } = useAuth();
  const [selectedReturn, setSelectedReturn] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const tryReturnBook = (reservationId) => {
    setSelectedReturn(reservationId);
    setShowConfirm(true);
  };

  const confirmReturn = async () => {
    try {
      await returnBook(token, selectedReturn);
      setShowConfirm(false);
      account();
    } catch (e) {
      console.error(e.message);
    }
  };

  useEffect(() => {
    account();
  }, [account]);

  if (!token) {
    return (
      <div className="account-container">
        <p className="not-logged-in">
          Please <Link to="/login">log in</Link> or{" "}
          <Link to="/register">register</Link> to view your account.
        </p>
      </div>
    );
  }

  if (!data) return <p>Loading...</p>;

  return (
    <div className="account-container">
      <div className="account">
        <h1>Account Information</h1>
        <p>First Name: {data.firstname}</p>
        <p>Last Name: {data.lastname}</p>
        <p>Email: {data.email}</p>
      </div>

      <div className="reservations">
        <h2>Your Reservations</h2>
        {data.reservations.length === 0 ? (
          <p>You have no reservations.</p>
        ) : (
          data.reservations.map((reservation) => (
            <li key={reservation.id}>
              {reservation.title}
              <Link to={`/books/${reservation.bookid}`}>Details</Link>
              <button onClick={() => tryReturnBook(reservation.id)}>
                Return Book
              </button>
            </li>
          ))
        )}
      </div>

      {showConfirm && (
        <div className="confirm-popup">
          <p>Are you sure you want to return this book?</p>
          <button onClick={confirmReturn}>Confirm</button>
          <button onClick={() => setShowConfirm(false)}>Cancel</button>
        </div>
      )}
    </div>
  );
}