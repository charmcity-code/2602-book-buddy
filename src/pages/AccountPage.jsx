import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getProfile, getUserReservations, returnBook } from "../api";

export default function AccountPage() {
  const { token, user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    if (!token) return;
    getProfile(token).then(setProfile);
    getUserReservations(token).then(setReservations);
  }, [token]);

  async function handleReturn(bookId) {
    const res = await returnBook(bookId, token);
    if (res.success) {
      setReservations(reservations.filter((r) => r.id !== bookId));
    }
  }

  if (!token) return <div>Please log in to view your account.</div>;

  if (!profile) return <div>Loading...</div>;

  return (
    <div>
      <h2>Your Account</h2>
      <p>Name: {profile.name}</p>
      <p>Email: {profile.email}</p>

      <h3>Your Reservations</h3>
      {reservations.map((r) => (
        <ReservationItem
          key={r.id}
          reservation={r}
          onReturn={handleReturn}
        />
      ))}
    </div>
  );
}
