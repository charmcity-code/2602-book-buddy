export default function ReservationItem({ reservation, onReturn }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "1rem", margin: "1rem" }}>
      <h3>{reservation.title}</h3>
      <button onClick={() => onReturn(reservation.id)}>Return</button>
    </div>
  );
}
