/**
 * HomePage Component
 *
 * Main landing page component that serves as the entry point for users.
 * Combines the NavBar and Hero components into a cohesive layout.
 */

import React from 'react';
import NavBar from '../components/NavBar/NavBar';
import Hero from '../components/Hero/Hero';

/**
 * HomePage component renders the main landing page of the application
 * with navigation and hero section.
 *
 * @returns {JSX.Element} The rendered HomePage component
 */
const HomePage = () => {
  return (
    <div className="homepage-container">
      <header>
        <NavBar />
      </header>

      <main>
        <section className="hero-section">
          <Hero />
        </section>

        {/* Additional content sections can be added here as the MVP evolves */}
      </main>
    </div>
  );
};

export default HomePage;
