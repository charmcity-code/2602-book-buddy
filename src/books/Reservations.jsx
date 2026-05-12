export default function Reservations({ reservations, syncReservations }) {
  return (
    <ul>
      {reservations.map((reservation) => (
        <ReservationListItem
          key={reservation.id}
          title={reservation.title}
          author={reservation.author}
          description={reservation.description}
          coverimage={reservation.coverimage}

        />
      ))}
    </ul>
  );
}