import { useReducer } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import HomePage from './HomePage';
import BookingPage from './BookingPage';
import ConfirmedBooking from './ConfirmedBooking';
import Specials from './Specials';
import Chicago from './Chicago';
import { fetchAPI, submitAPI } from './api';

/**
 * Parses a YYYY-MM-DD date string in local time to avoid UTC off-by-one shifts.
 */
function toLocalDate(dateInput) {
  if (dateInput instanceof Date) {
    return dateInput;
  }
  if (typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateInput)) {
    const [year, month, day] = dateInput.split('-').map(Number);
    return new Date(year, month - 1, day);
  }
  return new Date();
}

/**
 * Returns the initial list of available reservation times for today.
 */
export function initializeTimes() {
  const today = new Date();
  return fetchAPI(today);
}

/**
 * Reducer for available reservation times based on the selected date.
 */
export function updateTimes(state, action) {
  if (action && action.type === 'UPDATE_TIMES' && action.date) {
    const selectedDate = toLocalDate(action.date);
    return fetchAPI(selectedDate);
  }
  return state;
}

/**
 * Main application router and lifted booking state container.
 */
function Main() {
  const [availableTimes, dispatch] = useReducer(updateTimes, undefined, initializeTimes);
  const navigate = useNavigate();

  /**
   * Submits reservation data to the booking API and navigates to confirmation on success.
   * Returns true if submitted successfully, or false if submission failed.
   */
  function submitForm(formData) {
    try {
      const isSubmitted = submitAPI(formData);
      if (isSubmitted) {
        navigate('/confirmed', { state: formData });
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  return (
    <main id="main-content" className="site-main">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/booking"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
            />
          }
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
        <Route path="/about" element={<Chicago />} />
        <Route path="/menu" element={<Specials />} />
        <Route path="/order-online" element={<Specials />} />
        <Route
          path="/login"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
            />
          }
        />
        {/* Fallback route prevents blank screens on unknown URLs */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </main>
  );
}

export default Main;
