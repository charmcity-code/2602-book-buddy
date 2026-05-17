import { useAuth } from "./AuthContext";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { returnBook } from "../api/reservations";
import "../design/Account.css";

export default function Account() {
  const { token, data, account } = useAuth();
  const [selectedReturn, setSelectedReturn] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
// for returning a book - pass in reservation id
  const tryReturnBook = (reservationId) => {
    setSelectedReturn(reservationId);
    setShowConfirm(true);
  };
//confirmation use state to kick off the return on confirm
  const confirmReturn = async () => {
    try {
      await returnBook(token, selectedReturn);
      setShowConfirm(false);
      account();
    } catch (e) {
      console.error(e.message);
    }
  };
//use effect to check account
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
        <p><strong> First Name:</strong> {data.firstname}</p>
        <p><strong> Last Name:</strong>  {data.lastname}</p>
        <p><strong> Email:</strong>  {data.email}</p>
      </div>
      <div className="reservations">
  <h2>Your Reservations</h2>
  {/* map over the reservations list with books that are reserved to this account.
  I also wanted to add the details section so a person could remember more about
  the book they have reserved in case they forgot */}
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


{/* on click of return confirmation pop up displays */}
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