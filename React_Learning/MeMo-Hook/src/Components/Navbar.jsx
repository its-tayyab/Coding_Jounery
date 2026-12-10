import React, { useState } from "react";

const Navbar = () => {
  const [count, setCount] = useState(0);

  return (
    <nav className="nav">
      <ul>
        <li className="li">Home</li>
        <li className="li">Go Back</li>
        <li className="li">
          <button
            onClick={() => setCount((count) => count + 1)}
            className="navbar-btn"
          >
            Count Is {count}
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
