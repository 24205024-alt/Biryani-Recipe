
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Biryani House</h2>

      <div>
        <Link to="/">Home</Link>
        <a href="/#menu">Menu</a>
        <Link to="/about">About</Link>
        <a href="/#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
