import React from "react";
import { NavLink } from "react-router-dom";
import "./App.css";

function Navbar() {
  return (
    <ul className="nav mb-4">
      <li className="nav-item">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>
      </li>
      <li className="nav-item">
        <NavLink to="/about" className="nav-link">
          About
        </NavLink>
      </li>
      <li className="nav-item">
        <NavLink to="/contact" className="nav-link">
          Contact
        </NavLink>
      </li>
    </ul>
  );
}

export default Navbar;
