import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './NavBar.module.css';
import NavBarResponsive from './NavBarResponsive';

/**
 * Navigation links configuration
 */
const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' }
];

/**
 * NavBar component props interface
 */
interface NavBarProps {
  /**
   * Optional custom class name for the navbar
   */
  className?: string;
}

/**
 * NavBar Component - Provides navigation for the application
 *
 * @param props - Component props
 * @returns React component
 */
const NavBar: React.FC<NavBarProps> = ({ className = '' }) => {
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  // Check if viewport is mobile size
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check
    checkIfMobile();

    // Add listener for window resize
    window.addEventListener('resize', checkIfMobile);

    // Cleanup listener on component unmount
    return () => {
      window.removeEventListener('resize', checkIfMobile);
    };
  }, []);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navbarClasses = `${styles.navbar} ${isScrolled ? styles.scrolled : ''} ${className}`;

  return (
    <nav className={navbarClasses} role="navigation" aria-label="Main navigation">
      <div className={styles.navbarContent}>
        <div className={styles.logoContainer}>
          <Link to="/" className={styles.logo} aria-label="Home">
            <span>LKO</span>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        {!isMobile && (
          <div className={styles.navLinks}>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className={styles.navLink}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}

        {/* CTA Button - Show on desktop only */}
        {!isMobile && (
          <div className={styles.ctaContainer}>
            <Link to="/signup" className={styles.ctaButton}>
              Get Started
            </Link>
          </div>
        )}

        {/* Mobile Menu */}
        {isMobile && <NavBarResponsive links={navLinks} />}
      </div>
    </nav>
  );
};

export default NavBar;
