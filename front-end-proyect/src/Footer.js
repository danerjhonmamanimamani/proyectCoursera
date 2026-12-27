import { Link } from 'react-router-dom';
import logo from './assets/Logo.svg';

function Footer() {
  return (
    <footer className="site-footer" aria-label="Footer">
      <div className="site-footer__inner">
        <Link to="/" aria-label="Little Lemon Home">
          <img className="site-footer__logo" src={logo} alt="Little Lemon logo" />
        </Link>

        <nav className="site-footer__section" aria-label="Doormat navigation">
          <h3 className="site-footer__heading">Doormat Navigation</h3>
          <ul className="site-footer__list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/booking">Reservations</Link></li>
            <li><Link to="/order-online">Order Online</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </nav>

        <section className="site-footer__section" aria-labelledby="footer-contact">
          <h3 id="footer-contact" className="site-footer__heading">Contact</h3>
          <address className="site-footer__address">
            <ul className="site-footer__list">
              <li>123 Lemon Ave, Chicago, IL</li>
              <li><a href="tel:+13125550192">(312) 555-0192</a></li>
              <li><a href="mailto:hello@littlelemon.com">hello@littlelemon.com</a></li>
            </ul>
          </address>
        </section>

        <section className="site-footer__section" aria-labelledby="footer-social">
          <h3 id="footer-social" className="site-footer__heading">Social Media Links</h3>
          <ul className="site-footer__list">
            <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
          </ul>
        </section>
      </div>

      <div className="site-footer__bottom">
        <p className="site-footer__copyright">
          © {new Date().getFullYear()} <span>Little Lemon</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
