import React from "react";
import Button from "./Button";


const Navbar = () => {
  return (
    <nav className="nav">
      <ul>
        <li className="li">Home</li>
        <li className="li">Go Back</li>
        <li className="li">
          <Button />
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
