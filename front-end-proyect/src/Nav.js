import { Link } from 'react-router-dom';

function Nav() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <ul className="site-nav__list">
        <li><Link className="site-nav__link" to="/">Home</Link></li>
        <li><Link className="site-nav__link" to="/about">About</Link></li>
        <li><Link className="site-nav__link" to="/menu">Menu</Link></li>
        <li><Link className="site-nav__link" to="/booking">Reservations</Link></li>
        <li><Link className="site-nav__link" to="/order-online">Order Online</Link></li>
        <li><Link className="site-nav__link" to="/login">Login</Link></li>
      </ul>
    </nav>
  );
}

export default Nav;
