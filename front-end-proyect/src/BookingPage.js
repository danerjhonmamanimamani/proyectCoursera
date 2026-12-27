import BookingForm from './BookingForm';

function BookingPage() {
  return (
    <>
      <section className="booking-page" aria-labelledby="booking-heading">
        <div className="section-inner booking-page__inner">
          <h1 id="booking-heading" className="booking-page__title">
            Reserve a Table
          </h1>
          <h2 className="booking-page__subtitle">Little Lemon — Chicago</h2>
          <p className="booking-page__description">
            Book your table in advance and let us know if you are celebrating a
            special occasion so our team can prepare something memorable for your visit.
          </p>
        </div>
      </section>

      <section className="booking-section" aria-label="Table reservation form">
        <div className="section-inner booking-section__grid">
          <div className="booking-section__card">
            <h3 className="booking-section__heading">Find a Table</h3>
            <BookingForm />
          </div>

          <aside className="booking-section__info">
            <h4>Dining Hours &amp; Details</h4>
            <p>
              We welcome dinner reservations daily from 17:00 to 22:00 at our
              Chicago bistro. For groups larger than 10 guests, please call us
              directly at (312) 555-0192.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}

export default BookingPage;
