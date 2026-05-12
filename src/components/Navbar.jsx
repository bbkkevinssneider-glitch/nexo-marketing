import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="logo-icon">◈</span>
        <div className="logo-text">
          <span className="logo-nexo">NEXO</span>
          <span className="logo-marketing">MARKETING</span>
        </div>
      </div>
      <ul className="navbar-links">
        <li><a href="#work">Work</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  )
}

export default Navbar