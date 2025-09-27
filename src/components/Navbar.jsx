import React from 'react'
import '../css/Navbar.css'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="navbar">
      <Link className="nav-content" to="/">
        Home
      </Link>
      <Link className="nav-content" to="/About">
        About
      </Link>
      <Link className="nav-content" to="/History">
        History
      </Link>
      <Link className="nav-content" to="/Tourism">
        Tourism
      </Link>
    </div>
  );
}

export default Navbar