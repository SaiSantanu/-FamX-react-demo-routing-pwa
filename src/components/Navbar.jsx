import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="logo-container" onClick={closeMenu}>
          <img src="lion.svg" alt="FamX Logo" className="logo-img" />
          <span className="logo-text">FamX</span>
        </Link>

        {/* Desktop links */}
        <ul className="nav-links">
          <li><NavLink to="/" style={({ isActive }) => ({ color: isActive ? "blue" : "black" })}>Home</NavLink></li>
          <li><NavLink to="/about" style={({ isActive }) => ({ color: isActive ? "blue" : "black" })}>About</NavLink></li>
          <li><NavLink to="/services" style={({ isActive }) => ({ color: isActive ? "blue" : "black" })}>Services</NavLink></li>
          <li><NavLink to="/contact" style={({ isActive }) => ({ color: isActive ? "blue" : "black" })}>Contact</NavLink></li>
        </ul>

        <div className="navbar__right">
          <Link to="/login" className="login-btn" onClick={closeMenu}>Login</Link>

          {/* Hamburger button */}
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div className={`mobile-menu ${menuOpen ? "visible" : ""}`}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        <NavLink to="/login" onClick={closeMenu} className="mobile-login">Login</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
