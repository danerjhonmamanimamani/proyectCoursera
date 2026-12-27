import logo from './assets/Logo.svg';

function Footer() {
  return (
    <footer>
      <img src={logo} alt="Little Lemon logo" />

      <section>
        <h3>Doormat Navigation</h3>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/menu">Menu</a></li>
          <li><a href="/reservations">Reservations</a></li>
          <li><a href="/order-online">Order Online</a></li>
          <li><a href="/login">Login</a></li>
        </ul>
      </section>

      <section>
        <h3>Contact</h3>
        <ul>
          <li>123 Lemon Ave, Chicago, IL</li>
          <li><a href="tel:+13125550192">(312) 555-0192</a></li>
          <li><a href="mailto:hello@littlelemon.com">hello@littlelemon.com</a></li>
        </ul>
      </section>

      <section>
        <h3>Social Media Links</h3>
        <ul>
          <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a></li>
          <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
        </ul>
      </section>
    </footer>
  );
}

export default Footer;
