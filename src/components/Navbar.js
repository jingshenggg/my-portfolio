import { useState, useEffect, useCallback, memo } from "react";
import "../css/Navbar.css";

const menuItems = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#sidehustles", label: "Side Hustles" },
  { href: "#contact", label: "Contact", cta: true }
];

function Logo({ onClick }) {
  return (
    <button className="logo" onClick={onClick} aria-label="Jing Sheng – back to top">
      Jing Sheng<span className="logo-dot" aria-hidden="true">.</span>
    </button>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  const toggleMenu = useCallback(() => setIsOpen((open) => !open), []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('.hamburger-menu')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen]);

  // Close menu with the Escape key
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Update active section + "scrolled" shadow based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = menuItems.map(item => item.href.substring(1));
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });
      setActiveSection(current || "");
      setScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = scrolled ? "scrolled" : "";

  return (
    <>
      <a href="#main" className="skip-to-main">Skip to main content</a>

      {/* Desktop Nav */}
      <nav id="desktop-nav" className={navClass} aria-label="Main navigation">
        <div className="nav-inner">
          <Logo onClick={handleScrollToTop} />
          <ul className="nav-links">
            {menuItems.map(({ href, label, cta }) => {
              const isActive = activeSection === href.substring(1);
              return (
                <li key={href}>
                  <a
                    href={href}
                    className={[isActive && "active", cta && "nav-cta"].filter(Boolean).join(" ")}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Mobile Nav */}
      <nav id="hamburger-nav" className={navClass} aria-label="Mobile navigation">
        <div className="nav-inner">
          <Logo onClick={handleScrollToTop} />
          <div className="hamburger-menu">
            <button
              className={`hamburger-icon ${isOpen ? "open" : ""}`}
              onClick={toggleMenu}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            <ul id="mobile-menu" className={`menu-links ${isOpen ? "open" : ""}`}>
              {menuItems.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={toggleMenu}
                    className={activeSection === href.substring(1) ? 'active' : ''}
                    aria-current={activeSection === href.substring(1) ? 'page' : undefined}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

// Memoize the component since it rarely changes
export default memo(Navbar);
