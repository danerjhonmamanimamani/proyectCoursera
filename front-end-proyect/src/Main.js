import { Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import BookingPage from './BookingPage';
import Specials from './Specials';
import Chicago from './Chicago';

function Main() {
  return (
    <main className="site-main">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/about" element={<Chicago />} />
        <Route path="/menu" element={<Specials />} />
        <Route path="/order-online" element={<Specials />} />
        <Route path="/login" element={<BookingPage />} />
      </Routes>
    </main>
  );
}

export default Main;
