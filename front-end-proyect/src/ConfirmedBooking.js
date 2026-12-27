import { Link, useLocation } from 'react-router-dom';

function ConfirmedBooking() {
  const location = useLocation();
  const booking = location.state;

  return (
    <section className="confirmed-page" aria-labelledby="confirmed-heading">
      <div className="section-inner">
        <div className="confirmed-card">
          <div className="confirmed-card__badge" aria-hidden="true">
            ✓
          </div>
          <h1 id="confirmed-heading" className="confirmed-card__title">
            Booking Confirmed!
          </h1>
          <p className="confirmed-card__message">
            Your table reservation at Little Lemon Chicago has been confirmed. We
            look forward to welcoming you!
          </p>

          {booking && (
            <dl className="confirmed-card__details">
              <div>
                <dt>Date</dt>
                <dd>{booking.date}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>{booking.time}</dd>
              </div>
              <div>
                <dt>Guests</dt>
                <dd>{booking.guests}</dd>
              </div>
              <div>
                <dt>Occasion</dt>
                <dd>{booking.occasion}</dd>
              </div>
            </dl>
          )}

          <div className="confirmed-card__actions">
            <Link to="/" className="cta-button">
              Back to Home
            </Link>
            <Link to="/booking" className="confirmed-card__secondary">
              Make Another Reservation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ConfirmedBooking;
