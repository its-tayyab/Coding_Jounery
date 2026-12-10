import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Navbar</div>

      <ul className="nav-links">
        <li>
          <NavLink className={({ isActive }) => (isActive ? "red" : "")} to="/">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) => (isActive ? "red" : "")}
            to="/home"
          >
            App
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) => (isActive ? "red" : "")}
            to="/ser"
          >
            Services
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) => (isActive ? "red" : "")}
            to="/contact"
          >
            Contact
          </NavLink>
        </li>
      </ul>

      <button className="nav-btn">Get Started</button>
    </nav>
  );
}

export default Navbar
