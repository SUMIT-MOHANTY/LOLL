import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './NavBarResponsive.module.css';

const NavBarResponsive: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className={styles.header}>
      <button className={styles.toggle} onClick={() => setOpen(!open)}>

      </button>
      {open && (
        <nav className={styles.menu}>
          <Link to="/" onClick={() => setOpen(false)}>
            Home
          </Link>
        </nav>
      )}
    </header>
  );
};

export default NavBarResponsive;
