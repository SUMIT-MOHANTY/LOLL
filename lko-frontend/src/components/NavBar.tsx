import React from 'react';
import { Link } from 'react-router-dom';

const NavBar: React.FC = () => (
  <nav style={{ padding: '1rem', background: '#333', color: '#fff' }}>
    <Link to="/" style={{ color: '#fff', marginRight: '1rem' }}>
      Home
    </Link>
  </nav>
);

export default NavBar;
