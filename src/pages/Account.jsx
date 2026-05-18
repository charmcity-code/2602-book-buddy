import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getProfile, getUserReservations, returnBook } from "../api";

export default function AccountPage() {
  const { token } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    if (!token) return;

    getProfile(token).then(setProfile);
    getUserReservations(token).then(setReservations);
  }, [token, refresh]);

  async function handleReturn(reservationId) {
    const res = await returnBook(reservationId, token);

    const isSuccess =
      res.success === true ||
      res.message === "Reservation deleted successfully" ||
      res.id ||
      res.reservationId;

    if (isSuccess) {
      setReservations((prev) =>
        prev.filter((r) => r.id !== reservationId)
      );
      setRefresh((prev) => !prev);
    }
  }

  if (!token) return <div>Please log in to view account</div>;
  if (!profile) return <div>Loading</div>;

  return (
    <div className="account-page">
      <h2>Your Account</h2>
      <p>Name: {profile.firstname} {profile.lastname}</p>
      <p>Email: {profile.email}</p>
      <h3>Your Reservations</h3>
      <div className="reservation-list">
        {reservations.map((r) => (
          <div key={r.id} className="reservation-card">
            {r.coverimage && (
              <img
                src={r.coverimage}
                alt={r.title}
                className="small-cover"
              />
            )}
            <h4>{r.title}</h4>
            <button onClick={() => handleReturn(r.id)}>
              Return
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}