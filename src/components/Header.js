import './Header.css';
import { FaShoppingCart, FaBell, FaUserCircle } from 'react-icons/fa';

function Header() {
  return (
    <header className="header">
      <h1 className="logo">Shopify</h1>
      <div className="icons">
        <FaShoppingCart className="icon" title="Cart" />
        <FaBell className="icon" title="Notifications" />
        <FaUserCircle className="icon" title="Profile" />
      </div>
    </header>
  );
}

export default Header;
