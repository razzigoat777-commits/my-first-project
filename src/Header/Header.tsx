
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useSiteContent } from "../SiteContent";
import "./Header.css";

const links = [
  { label: "HOME", href: "#home", number: "01" },
  { label: "ABOUT", href: "#about", number: "02" },
  { label: "LIVE", href: "#live", number: "03" },
  { label: "VIDEOS", href: "#videos", number: "04" },
  { label: "SOCIALS", href: "#socials", number: "05" },
];

function Header() {
  const { content } = useSiteContent();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const kickUrl = content.kickUrl || "https://kick.com/muslim333x";
  const logoText = content.logoText?.trim() || content.creatorName || "MUSLIM333X";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const toggleMenu = () => {
    setMenuOpen((open) => !open);
  };

  return (
    <header className={`site-header ${scrolled ? "header-scrolled" : ""}`}>
      <div className="header-inner">
        <a
          href="#home"
          className="header-logo"
          onClick={closeMenu}
          aria-label={`${logoText} home`}
        >
          {logoText}
          <span>.</span>
        </a>

        <nav
          id="mobile-navigation"
          className={`header-nav ${menuOpen ? "header-nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="header-nav-link"
              onClick={closeMenu}
            >
              <span className="header-link-number">{link.number}</span>
              {link.label}
            </a>
          ))}

          <a
            href={kickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="header-mobile-kick"
            onClick={closeMenu}
          >
            ENTER KICK
            <ArrowUpRight size={16} />
          </a>
        </nav>

        <div className="header-actions">
          <a
            href={kickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="header-kick-button"
          >
            <span>ENTER KICK</span>
            <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            className="header-menu-button"
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <button
          type="button"
          className="header-menu-backdrop"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
      )}
    </header>
  );
}

export default Header;
