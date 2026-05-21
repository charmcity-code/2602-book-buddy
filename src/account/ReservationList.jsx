import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { getReservations } from "../api/Reservations";
import { Link } from "react-router";
import { returnBook } from "../api/Reservations";

export default function ReservationList() {
  const { token } = useAuth();
  const [reservations, setReservations] = useState([]);

  const syncReservations = async () => {
    const data = await getReservations(token);
    setReservations(data);
  };

  useEffect(() => {
    syncReservations();
  }, []);

  return (
    <ul id="reservations">
      {reservations.map((reservation) => (
        <ReservationListItem
          key={reservation.id}
          reservation={reservation}
          syncReservations={syncReservations}
        />
      ))}
    </ul>
  );
}

function ReservationListItem({ reservation, syncReservations }) {
  const { token } = useAuth();

  const tryReturn = async () => {
    try {
      await returnBook(token, reservation.id);
      syncReservations();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <li className="reservation">
      <Link to={"/books/" + reservation.bookid}>{reservation.title}</Link>
      <p>{reservation.author}</p>
      <button onClick={tryReturn}>Return book</button>
    </li>
  );
}
