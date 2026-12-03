
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <h2>Biryani House</h2>
      <p>Experience the authentic taste of biryani.</p>

      <Link to="/">Home</Link>
      <Link to="/about">About Us</Link>

      <p>© 2026 Biryani House. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
