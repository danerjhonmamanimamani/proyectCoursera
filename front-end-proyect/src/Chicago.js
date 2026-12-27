import marioAdrianA from './assets/mario-adrian-a.jpg';
import marioAdrianB from './assets/mario-adrian-b.jpg';

function Chicago() {
  return (
    <section className="about" aria-labelledby="about-heading">
      <div className="section-inner two-col-grid about__grid">
        <div className="about__content">
          <h2 id="about-heading" className="about__title">Little Lemon</h2>
          <h3 className="about__subtitle">Chicago</h3>
          <p className="about__description">
            Little Lemon is a charming neighborhood bistro that serves simple food
            and classic cocktails in a lively but casual environment. The restaurant
            features a locally-sourced menu with daily specials.
          </p>
          <p className="about__description">
            Owned by two Italian brothers, Mario and Adrian, who moved to the United
            States to pursue their shared dream of owning a restaurant.
          </p>
        </div>

        <figure className="about__media">
          <img
            src={marioAdrianA}
            alt="Mario and Adrian preparing dishes in the Little Lemon kitchen"
            className="about__photo about__photo--back"
          />
          <img
            src={marioAdrianB}
            alt="Mario and Adrian smiling together at Little Lemon Chicago"
            className="about__photo about__photo--front"
          />
        </figure>
      </div>
    </section>
  );
}

export default Chicago;
