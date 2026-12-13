import "./Navbar.scss";

function Navbar() {
  return (
    <header className="site-navbar">
      <div className="container navbar-inner">
        <a href="#">
          <img
            src="/images/common/header-logo.svg"
            alt="One Planet Partners"
            className="navbar-logo"
          />
        </a>

        <ul className="navbar-links d-none d-lg-flex">
          <li>
            <a href="#focus">Why We Exist</a>
          </li>

          <li>
            <a href="#about">About Us</a>
          </li>

          <li>
            <a href="#value-creation">Value Creation</a>
          </li>

          <li>
            <a href="#climate-transition">Climate Transition</a>
          </li>

          <li>
            <a href="#why-us">Why Us</a>
          </li>

          <li>
            <a href="#insights">Insights</a>
          </li>

          <li>
            <a href="#contact">Contact Us</a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Navbar;
