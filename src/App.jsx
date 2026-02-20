import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Contact from './pages/Contact';
import OrderHistory from './pages/OrderHistory';
import Profile from './pages/Profile';
import TrackOrder from './pages/TrackOrder';
import Favorites from './pages/Favorites';
import PaymentMethod from './pages/PaymentMethod';
import LogoutConfirm from './pages/LogoutConfirm';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-beige-light">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/products" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/account/order-history" element={<OrderHistory />} />
            <Route path="/account/profile-security" element={<Profile />} />
            <Route path="/account/track-order" element={<TrackOrder />} />
            <Route path="/account/favorites" element={<Favorites />} />
            <Route path="/account/payment-method" element={<PaymentMethod />} />
            <Route path="/logout-confirm" element={<LogoutConfirm />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
