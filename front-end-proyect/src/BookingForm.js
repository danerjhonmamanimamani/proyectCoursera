import { useEffect, useState } from 'react';

function BookingForm({ availableTimes = [], dispatch = () => {} }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState(availableTimes[0] || '17:00');
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState('Birthday');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (availableTimes.length > 0 && !availableTimes.includes(time)) {
      setTime(availableTimes[0]);
    }
  }, [availableTimes, time]);

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);
    setSubmitted(false);
    dispatch({ type: 'UPDATE_TIMES', date: selectedDate });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="booking-form__field">
        <label htmlFor="res-date">Choose date</label>
        <input
          type="date"
          id="res-date"
          value={date}
          onChange={handleDateChange}
          required
        />
      </div>

      <div className="booking-form__field">
        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          value={time}
          onChange={(e) => {
            setTime(e.target.value);
            setSubmitted(false);
          }}
        >
          {availableTimes.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
      </div>

      <div className="booking-form__field">
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          placeholder="1"
          min="1"
          max="10"
          id="guests"
          value={guests}
          onChange={(e) => {
            setGuests(Number(e.target.value));
            setSubmitted(false);
          }}
          required
        />
      </div>

      <div className="booking-form__field">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          value={occasion}
          onChange={(e) => {
            setOccasion(e.target.value);
            setSubmitted(false);
          }}
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Engagement">Engagement</option>
        </select>
      </div>

      <input
        type="submit"
        value="Make Your reservation"
        className="cta-button booking-form__submit"
      />

      {submitted && (
        <p className="booking-form__confirmation" role="status">
          Reservation details ready for <strong>{date || 'selected date'}</strong> at{' '}
          <strong>{time}</strong> ({guests} {guests === 1 ? 'guest' : 'guests'},{' '}
          {occasion}).
        </p>
      )}
    </form>
  );
}

export default BookingForm;
