function BookingSlot({ time }) {
  return (
    <li className="booking-slot">
      <span className="booking-slot__time">{time}</span>
      <span className="booking-slot__status">Available</span>
    </li>
  );
}

export default BookingSlot;
