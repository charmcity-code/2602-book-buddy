import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getProfile, getUserReservations, returnBook } from "../api";

export default function AccountPage() {
  const { token } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    if (!token) return;

    getProfile(token).then((data) => {
      setProfile(data);
    });

    getUserReservations(token).then((data) => {
      setReservations(data);
    });
  }, [token]);

  async function handleReturn(reservationId) {
    const res = await returnBook(reservationId, token);

    if (res.success || res.message === "Reservation deleted successfully") {
      setReservations(reservations.filter((r) => r.id !== reservationId));
    }
  }

  if (!token) return <div>Please log in to view your account.</div>;
  if (!profile) return <div>Loading...</div>;

  return (
    <div>
      <h2>Your Account</h2>
      <p>Name: {profile.firstname} {profile.lastname}</p>
      <p>Email: {profile.email}</p>

      <h3>Your Reservations</h3>
      {reservations.map((r) => (
        <div key={r.id}>
          <h4>{r.title}</h4>
          <button onClick={() => handleReturn(r.id)}>Return</button>
        </div>
      ))}
    </div>
  );
}
