import React from "react";
import { IoMdCart } from "react-icons/io";
import { NavLink } from "react-router-dom";
import "./Navbar.css"; 

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <NavLink to="/">
          <img
            className="navbar-logo"
            src="https://imgs.search.brave.com/qKeoAJvQp8GGQZn283vp-QtFOU47lgYaF3Z37vok0qM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4x/LmRlc2lnbmhpbGwu/Y29tL3VwbG9hZHMv/bG9nby1tYWtlci8y/NjU0ODg3LzM3ODUw/MDMuc3Zn"
            alt="logo"
          />
        </NavLink>
      </div>

      <div className="navbar-right">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>

        <NavLink to="/cart" className="nav-link cart-icon">
          <IoMdCart size={28} />
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
