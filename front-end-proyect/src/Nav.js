import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/booking', label: 'Reservations' },
  { to: '/order-online', label: 'Order Online' },
  { to: '/login', label: 'Login' },
];

function Nav() {
  const { pathname } = useLocation();

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <ul className="site-nav__list">
        {navItems.map(({ to, label }) => (
          <li key={to}>
            <Link
              className="site-nav__link"
              to={to}
              aria-current={pathname === to ? 'page' : undefined}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
