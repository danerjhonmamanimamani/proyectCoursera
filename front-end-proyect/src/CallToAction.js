import { Link } from 'react-router-dom';
import heroFood from './assets/hero-food.jpg';

function CallToAction() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__inner">
        <div className="hero__content">
          <h1 id="hero-heading" className="hero__title">Little Lemon</h1>
          <h2 className="hero__subtitle">Chicago</h2>
          <p className="hero__description">
            We are a family owned Mediterranean restaurant, focused on traditional
            recipes served with a modern twist.
          </p>
          <Link to="/booking" className="cta-button" aria-label="On Click">
            Reserve a Table
          </Link>
        </div>

        <div className="hero__media">
          <img
            src={heroFood}
            alt="Little Lemon chef serving Mediterranean bruschetta"
            className="hero__image"
          />
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
