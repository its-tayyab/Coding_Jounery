'use client'
import React, { memo } from "react";

const Navbar = ({ adjective, changeADJ }) => {
  console.log("NavBar rendered");
  return (
    <nav className="nav">
      <ul>
        <li className="li">Home</li>
        <li className="li">Go Back</li>
        <li className="li">
          <button onClick={changeADJ} className="navbar-btn btn2">
            I'm {adjective} Navbar
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default memo(Navbar);
