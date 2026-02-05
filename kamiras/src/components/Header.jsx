// src/components/Header.jsx
import React from "react";
import { FaSearch, FaUser, FaHeart, FaShoppingCart } from "react-icons/fa";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      
      {/* Right Icons */}
      <div className="icons">
        <div className="icon-item">
          <FaSearch />
          <span>Search</span>
        </div>

        <div className="icon-item">
          <FaUser />
          <span>Login</span>
        </div>

        <div className="icon-item">
          <FaHeart />
          <span>Wishlist</span>
        </div>

        <div className="icon-item">
          <FaShoppingCart />
          <span>Cart</span>
        </div>
      </div>

      {/* Center Brand Section */}
      <div className="center-section">
        <h1 className="logo">KAMIRAS</h1>

        <div className="nav-links">
          <a href="#">Women</a>
          <span>|</span>
          <a href="#">Men</a>
          <span>|</span>
          <a href="#">Kids</a>
        </div>
      </div>

    </header>
  );
}
