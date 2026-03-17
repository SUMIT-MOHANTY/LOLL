import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './NavBar.module.css';
import NavBarResponsive from './NavBarResponsive';

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Link to="/">LKO</Link>
      </div>

      <div className={styles.desktopMenu}>
        <Link to="/" className={styles.navLink}>Home</Link>
        <Link to="/about" className={styles.navLink}>About</Link>
        <Link to="/services" className={styles.navLink}>Services</Link>
        <Link to="/contact" className={styles.navLink}>Contact</Link>
      </div>

      <button className={styles.menuButton} onClick={toggleMenu}>
        <span className={styles.menuIcon}></span>
      </button>

      {menuOpen && <NavBarResponsive onClose={toggleMenu} />}
    </nav>
  );
};

export default NavBar;
