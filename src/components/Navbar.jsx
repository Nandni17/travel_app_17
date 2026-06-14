import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <h2 className="logo">TravelApp</h2>

      {/* menu button */}
      <div className="menu-icon" onClick={() => setOpen(!open)}>
        ☰
      </div>

      {/* links */}
      <div className={`nav-links ${open ? "active" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/destinations" onClick={() => setOpen(false)}>Destinations</Link>
        <Link to="/booking" onClick={() => setOpen(false)}>Booking</Link>
        <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
        <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;