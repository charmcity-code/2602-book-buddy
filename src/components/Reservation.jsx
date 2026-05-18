export default function ReservationItem({ reservation, onReturn }) {
  return (
    <div>
      <h3>{reservation.title}</h3>
      <button onClick={() => onReturn(reservation.id)}>Return</button>
    </div>
  );
}