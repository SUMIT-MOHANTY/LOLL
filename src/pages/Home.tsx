import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';

const HomePage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      try {
        setIsLoading(false);
      } catch (err) {
        setError('Failed to load data');
        setIsLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="home-page">
      <Hero title="Welcome to React" subtitle="A Bulletproof React Application" />
      <div className="container">
        <h2>Getting Started</h2>
        <p>This is a bulletproof React application with TypeScript and Vite.</p>
      </div>
    </div>
  );
};

export default HomePage;
