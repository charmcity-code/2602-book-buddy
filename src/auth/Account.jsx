import { useAuth } from "./AuthContext";
import { Link } from "react-router";
import { useEffect } from "react";

export default function Account() {
  const { token, data, account } = useAuth();

    try {
      await returnBook(token, reservation.id);
      navigate("/");
    } catch (e) {
      setError(e.message);
    };

  useEffect(() => {
    account();
  }, [account]);

  // If not logged in, show this
  if (!token) {
    return (
      <div>
        <p>
          Please <Link to="/login">log in</Link> or{" "}
          <Link to="/register">register</Link>.
        </p>
      </div>
    );
  }
  // If logged in, show this
  if (!data) return <p>Loading...</p>;
  return (
    <div>
      <div className="account">
        <h1>Account Information</h1>
        {/* show user details here */}
        <ul>
          <li>First Name: {data.firstname}</li>
          <li>Last Name: {data.lastname}</li>
          <li>Email address: {data.email}</li>
        </ul>
      </div>
      {/* show reservations here */}
      <div className="reservations">
        {data.reservations.map((reservation) => (
          <li key={reservation.id}>
            {reservation.title}
            <button>Return Book</button>
          </li>
        ))}
      </div>
    </div>
  );
}

