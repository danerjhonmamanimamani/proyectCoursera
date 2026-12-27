import { Link } from 'react-router-dom';
import greekSaladImg from './assets/greek-salad.jpg';
import bruschettaImg from './assets/bruschetta.jpg';
import lemonDessertImg from './assets/lemon-dessert.jpg';

const specialsData = [
  {
    id: 'greek-salad',
    title: 'Greek salad',
    price: '$12.99',
    description:
      'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.',
    image: greekSaladImg,
    alt: 'Fresh Greek salad with olives, tomatoes, and feta cheese',
  },
  {
    id: 'bruschetta',
    title: 'Bruchetta',
    price: '$ 5.99',
    description:
      'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
    image: bruschettaImg,
    alt: 'Grilled bruschetta topped with tomatoes and fresh herbs',
  },
  {
    id: 'lemon-dessert',
    title: 'Lemon Dessert',
    price: '$ 5.00',
    description:
      "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
    image: lemonDessertImg,
    alt: 'Slice of layered lemon cake dessert with fresh lemons',
  },
];

function Specials() {
  return (
    <section className="specials" aria-labelledby="specials-heading">
      <div className="section-inner">
        <div className="specials__header">
          <h2 id="specials-heading" className="specials__title">
            This weeks specials!
          </h2>
          <Link to="/menu" className="cta-button" aria-label="On Click">
            Online Menu
          </Link>
        </div>

        <div className="cards-grid">
          {specialsData.map((dish) => (
            <article key={dish.id} className="special-card">
              <img
                src={dish.image}
                alt={dish.alt}
                className="special-card__image"
              />
              <div className="special-card__body">
                <div className="special-card__header">
                  <h4 className="special-card__title">{dish.title}</h4>
                  <span className="special-card__price">{dish.price}</span>
                </div>
                <p className="special-card__description">{dish.description}</p>
                <Link to="/order-online" className="special-card__order">
                  Order a delivery
                  <svg
                    className="special-card__icon"
                    width="20"
                    height="16"
                    viewBox="0 0 24 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="6" cy="15" r="3" stroke="currentColor" strokeWidth="2" />
                    <circle cx="18" cy="15" r="3" stroke="currentColor" strokeWidth="2" />
                    <path
                      d="M9 15H14L17 7H14M17 7L19 12M6 12C6 9 8 7 11 7H13"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect x="4" y="3" width="6" height="4" rx="1" fill="currentColor" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Specials;
