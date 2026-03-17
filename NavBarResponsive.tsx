import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './NavBar.module.css';

interface NavBarProps {
  links: Array<{ name: string; url: string }>;
}

/**
 * Responsive NavBar component that converts to a hamburger menu on mobile screens
 *
 * @param props - Component props including navigation links
 * @returns Responsive navigation bar component
 */
const NavBarResponsive: React.FC<NavBarProps> = ({ links }) => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Toggle menu open/closed
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Check if we're on a mobile screen
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // Initial check
    checkIfMobile();

    // Listen for window resize events
    window.addEventListener('resize', checkIfMobile);

    // Cleanup listener
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  // Close menu when pressing ESC key
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscKey);
    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [menuOpen]);

  return (
    <nav className={styles.navbar} ref={menuRef}>
      <div className={styles.navbarContainer}>
        <Link to="/" className={styles.navbarLogo}>
          LKO Landing
        </Link>

        {/* Hamburger Button - Only visible on mobile */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.active : ''}`}
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          aria-controls="navigationMenu"
        >
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
        </button>

        {/* Navigation Links - Will collapse on mobile */}
        <div
          id="navigationMenu"
          className={`${styles.navMenu} ${menuOpen ? styles.active : ''}`}
          aria-hidden={!menuOpen && isMobile}
        >
          <ul className={styles.navList}>
            {links.map((link, index) => (
              <li key={index} className={styles.navItem}>
                <Link
                  to={link.url}
                  className={styles.navLink}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBarResponsive;
