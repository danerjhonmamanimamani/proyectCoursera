function Nav() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <ul className="site-nav__list">
        <li><a className="site-nav__link" href="/">Home</a></li>
        <li><a className="site-nav__link" href="/about">About</a></li>
        <li><a className="site-nav__link" href="/menu">Menu</a></li>
        <li><a className="site-nav__link" href="/reservations">Reservations</a></li>
        <li><a className="site-nav__link" href="/order-online">Order Online</a></li>
        <li><a className="site-nav__link" href="/login">Login</a></li>
      </ul>
    </nav>
  );
}

export default Nav;
