import './Navbar.css'

const navLinks = ['Home', 'Studio', 'Services', 'Contact', 'FAQs']

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#" className="navbar__logo">Elementum</a>

        <nav className="navbar__nav" aria-label="Main navigation">
          <ul className="navbar__links">
            {navLinks.map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="navbar__link">{link}</a>
              </li>
            ))}
          </ul>
        </nav>

        <button className="navbar__menu-toggle" aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}
