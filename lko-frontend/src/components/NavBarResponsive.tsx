import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './NavBar.module.css';

interface NavBarResponsiveProps {
  onClose: () => void;
}

const NavBarResponsive = ({ onClose }: NavBarResponsiveProps) => {
  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest(`.${styles.mobileMenu}`) &&
          !target.closest(`.${styles.menuButton}`)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  return (
    <div className={styles.mobileMenu}>
      <Link to="/" className={styles.mobileNavLink} onClick={onClose}>Home</Link>
      <Link to="/about" className={styles.mobileNavLink} onClick={onClose}>About</Link>
      <Link to="/services" className={styles.mobileNavLink} onClick={onClose}>Services</Link>
      <Link to="/contact" className={styles.mobileNavLink} onClick={onClose}>Contact</Link>
    </div>
  );
};

export default NavBarResponsive;
