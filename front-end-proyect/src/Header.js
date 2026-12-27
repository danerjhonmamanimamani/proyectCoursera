import logo from './assets/Logo.svg';

function Header() {
  return (
    <header className="site-header">
      <img className="site-header__logo" src={logo} alt="Little Lemon logo" />
    </header>
  );
}

export default Header;
