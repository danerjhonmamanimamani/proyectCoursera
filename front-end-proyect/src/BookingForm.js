import { useEffect, useState } from 'react';

/**
 * Returns today's local date formatted as YYYY-MM-DD for HTML5 min attribute validation.
 */
export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Validates reservation fields on the client side and returns a map of field errors.
 */
export function validateBookingForm(
  { date, time, guests, occasion },
  minDate = getTodayDateString()
) {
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

/**
 * Controlled Little Lemon table reservation form with HTML5 and React validation.
 */
function BookingForm({ availableTimes = [], dispatch = () => {}, submitForm = () => true }) {
  const todayString = getTodayDateString();
  const hasAvailableTimes = availableTimes.length > 0;

  const [date, setDate] = useState('');
  const [time, setTime] = useState(availableTimes[0] || '');
  const [guests, setGuests] = useState('1');
  const [occasion, setOccasion] = useState('Birthday');
  const [submitError, setSubmitError] = useState('');
  const [touched, setTouched] = useState({
    date: false,
    time: false,
    guests: false,
    occasion: false,
  });

  // Keep selected time synchronized when availableTimes updates for a new date
  useEffect(() => {
    if (!hasAvailableTimes) {
      setTime('');
    } else if (!availableTimes.includes(time)) {
      setTime(availableTimes[0]);
    }
  }, [availableTimes, hasAvailableTimes, time]);

  const errors = validateBookingForm({ date, time, guests, occasion }, todayString);
  const isFormValid = hasAvailableTimes && Object.keys(errors).length === 0;

  const markTouched = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);
    setSubmitError('');
    markTouched('date');
    dispatch({ type: 'UPDATE_TIMES', date: selectedDate });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ date: true, time: true, guests: true, occasion: true });
    setSubmitError('');

    if (!isFormValid) {
      return;
    }

    const result = submitForm({ date, time, guests: Number(guests), occasion });
    if (result === false) {
      setSubmitError(
        'We could not complete your reservation right now. Please try again.'
      );
    }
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
              setSubmitError('');
              markTouched('time');
            }}
            onBlur={() => markTouched('time')}
            disabled={!hasAvailableTimes}
            required
            aria-required="true"
            aria-invalid={Boolean((touched.time && errors.time) || !hasAvailableTimes)}
            aria-describedby={
              !hasAvailableTimes || (touched.time && errors.time) ? 'res-time-error' : undefined
            }
          >
            {hasAvailableTimes ? (
              availableTimes.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))
            ) : (
              <option value="">No available times</option>
            )}
          </select>
          {!hasAvailableTimes ? (
            <p id="res-time-error" className="booking-form__error" role="alert">
              No time slots are available for the selected date. Please choose another date.
            </p>
          ) : (
            touched.time &&
            errors.time && (
              <p id="res-time-error" className="booking-form__error" role="alert">
                {errors.time}
              </p>
            )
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
              setSubmitError('');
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
              setSubmitError('');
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

        {submitError && (
          <p className="booking-form__error" role="alert">
            {submitError}
          </p>
        )}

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
