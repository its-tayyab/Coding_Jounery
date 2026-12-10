function Navbar(props) {
  return (
    <nav className="navbar">
      <div className="logo">{props.logoText}</div>

      <ul className="nav-links">
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      <button className="nav-btn">
        Sign Up
      </button>
      <button className="nav-btn">Log In</button>
    </nav>
  );
}

export default Navbar;
