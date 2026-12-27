const testimonialsData = [
  {
    id: 'sara',
    initials: 'SL',
    name: 'Sara Lopez',
    rating: 5,
    review: 'Seriously cannot stop thinking about the Greek salad and lemon dessert!',
  },
  {
    id: 'jon',
    initials: 'JD',
    name: 'Jon Do',
    rating: 5,
    review: "We had such a great time celebrating my grandmother's birthday here.",
  },
  {
    id: 'elena',
    initials: 'EM',
    name: 'Elena M.',
    rating: 5,
    review: 'Best Mediterranean bistro in Chicago. Warm service and fresh dishes.',
  },
  {
    id: 'marcus',
    initials: 'MT',
    name: 'Marcus T.',
    rating: 5,
    review: 'Such a chilled-out atmosphere — reserving a table online was effortless.',
  },
];

function CustomersSay() {
  return (
    <section className="testimonials" aria-labelledby="testimonials-heading">
      <div className="section-inner">
        <h2 id="testimonials-heading" className="testimonials__title">
          Testimonials
        </h2>

        <div className="testimonials-grid">
          {testimonialsData.map((item) => (
            <article key={item.id} className="testimonial-card">
              <div
                className="testimonial-card__stars"
                aria-label={`${item.rating} out of 5 stars`}
              >
                {'★'.repeat(item.rating)}
              </div>
              <div className="testimonial-card__profile">
                <div className="testimonial-card__avatar" aria-hidden="true">
                  {item.initials}
                </div>
                <h4 className="testimonial-card__name">{item.name}</h4>
              </div>
              <blockquote className="testimonial-card__review">
                {item.review}
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CustomersSay;
