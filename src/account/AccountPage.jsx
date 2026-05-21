import ReservationList from "./ReservationList";
import { getReservations } from "../api/Reservations";
import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { getAccount } from "../api/User";
import { useParams } from "react-router";
import { Link } from "react-router";

export default function AccountPage() {
  const { token } = useAuth();
  const [account, setAccount] = useState(null);

  const syncAccount = async () => {
    const data = await getAccount(token);
    setAccount(data);
  };

  useEffect(() => {
    syncAccount();
  }, [token]);

  if (!token)
    return (
      <p>
        Please <Link to="/login">log in</Link> to see your account.
      </p>
    );

  if (!account) {
    return <p>Loading...</p>;
  }
  return (
    <>
      <h1>Welcome, {account.firstname}!</h1>
      <p>Your email on file with us is {account.email}</p>
      <section>
        <h2>Your reservations:</h2>
        <ReservationList />
      </section>
    </>
  );
}
