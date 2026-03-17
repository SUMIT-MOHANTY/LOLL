import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div className="page home-page">
      <h2>Home Page</h2>
      <p>Welcome to our React application!</p>
      <Link to="/about">About Us</Link>
    </div>
  );
};

export default HomePage;
