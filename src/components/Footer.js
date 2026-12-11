import "../css/Footer.css";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#sidehustles", label: "Side Hustles" },
  { href: "#contact", label: "Contact" }
];

function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer>
      <div className="footer-content">
        <nav aria-label="Footer navigation">
          <div className="nav-links-container">
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        
        <div className="footer-bottom">
          <p className="copyright">
            Copyright &#169; {currentYear} Jing Sheng. All Rights Reserved.
          </p>
          <button 
            className="scroll-to-top"
            onClick={handleScrollToTop}
            aria-label="Scroll to top of page"
          >
            <span>↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
