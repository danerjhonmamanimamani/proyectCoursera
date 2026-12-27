import { useEffect, useState } from 'react';

export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateBookingForm({ date, time, guests, occasion }, minDate = getTodayDateString()) {
  const errors = {};

  if (!date) {
    errors.date = 'Please choose a reservation date.';
  } else if (date < minDate) {
    errors.date = 'Reservation date cannot be in the past.';
  }

  if (!time) {
    errors.time = 'Please choose a reservation time.';
  }

  const guestsNum = Number(guests);
  if (!Number.isInteger(guestsNum) || guestsNum < 1 || guestsNum > 10) {
    errors.guests = 'Number of guests must be between 1 and 10.';
  }

  if (!occasion) {
    errors.occasion = 'Please select an occasion.';
  }

  return errors;
}

function BookingForm({ availableTimes = [], dispatch = () => {}, submitForm = () => {} }) {
  const todayString = getTodayDateString();

  const [date, setDate] = useState('');
  const [time, setTime] = useState(availableTimes[0] || '17:00');
  const [guests, setGuests] = useState('1');
  const [occasion, setOccasion] = useState('Birthday');
  const [touched, setTouched] = useState({
    date: false,
    time: false,
    guests: false,
    occasion: false,
  });

  useEffect(() => {
    if (availableTimes.length > 0 && !availableTimes.includes(time)) {
      setTime(availableTimes[0]);
    }
  }, [availableTimes, time]);

  const errors = validateBookingForm({ date, time, guests, occasion }, todayString);
  const isFormValid = Object.keys(errors).length === 0;

  const markTouched = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);
    markTouched('date');
    dispatch({ type: 'UPDATE_TIMES', date: selectedDate });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ date: true, time: true, guests: true, occasion: true });
    if (!isFormValid) {
      return;
    }
    submitForm({ date, time, guests: Number(guests), occasion });
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit} aria-label="Table reservation form">
      <fieldset className="booking-form__fieldset">
        <legend className="sr-only">Reservation details</legend>
        <div className="booking-form__field">
        <label htmlFor="res-date">Choose date</label>
        <input
          type="date"
          id="res-date"
          min={todayString}
          value={date}
          onChange={handleDateChange}
          onBlur={() => markTouched('date')}
          required
          aria-required="true"
          aria-invalid={Boolean(touched.date && errors.date)}
          aria-describedby={touched.date && errors.date ? 'res-date-error' : undefined}
        />
        {touched.date && errors.date && (
          <p id="res-date-error" className="booking-form__error" role="alert">
            {errors.date}
          </p>
        )}
      </div>

      <div className="booking-form__field">
        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          value={time}
          onChange={(e) => {
            setTime(e.target.value);
            markTouched('time');
          }}
          onBlur={() => markTouched('time')}
          required
          aria-required="true"
          aria-invalid={Boolean(touched.time && errors.time)}
          aria-describedby={touched.time && errors.time ? 'res-time-error' : undefined}
        >
          {availableTimes.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        {touched.time && errors.time && (
          <p id="res-time-error" className="booking-form__error" role="alert">
            {errors.time}
          </p>
        )}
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
            setGuests(e.target.value);
            markTouched('guests');
          }}
          onBlur={() => markTouched('guests')}
          required
          aria-required="true"
          aria-invalid={Boolean(touched.guests && errors.guests)}
          aria-describedby={touched.guests && errors.guests ? 'guests-error' : undefined}
        />
        {touched.guests && errors.guests && (
          <p id="guests-error" className="booking-form__error" role="alert">
            {errors.guests}
          </p>
        )}
      </div>

      <div className="booking-form__field">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          value={occasion}
          onChange={(e) => {
            setOccasion(e.target.value);
            markTouched('occasion');
          }}
          onBlur={() => markTouched('occasion')}
          required
          aria-required="true"
          aria-invalid={Boolean(touched.occasion && errors.occasion)}
          aria-describedby={touched.occasion && errors.occasion ? 'occasion-error' : undefined}
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Engagement">Engagement</option>
        </select>
        {touched.occasion && errors.occasion && (
          <p id="occasion-error" className="booking-form__error" role="alert">
            {errors.occasion}
          </p>
        )}
      </div>

        <input
          type="submit"
          value="Make Your reservation"
          className="cta-button booking-form__submit"
          disabled={!isFormValid}
          aria-label="On Click"
        />
      </fieldset>
    </form>
  );
}

export default BookingForm;
