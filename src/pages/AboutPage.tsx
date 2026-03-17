import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  return (
    <div className="page about-page">
      <h2>About Page</h2>
      <p>This is a bulletproof React application created with Vite and TypeScript.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
};

export default AboutPage;
