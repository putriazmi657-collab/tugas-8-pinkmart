
import { NavLink } from "react-router-dom";
import { useProductContext } from "../context/ProductContext";

function Navbar() {
  const { cartCount } = useProductContext();

  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        PinkMart
      </NavLink>

      <div className="nav-links">
        <NavLink to="/">Beranda</NavLink>
        <NavLink to="/favorit">Favorit</NavLink>
        <NavLink to="/cart" className="cart-icon">
  🛒 <span>{cartCount}</span>
</NavLink>
        <NavLink to="/ulasan">Ulasan</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
