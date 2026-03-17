import React from 'react';

interface HeroProps {
  title: string;
  subtitle?: string;
}

const Hero: React.FC<HeroProps> = ({ title, subtitle }) => {
  return (
    <div className="hero">
      <h1>{title}</h1>
      {subtitle && <h2>{subtitle}</h2>}
      <p>A bulletproof React application with TypeScript</p>
    </div>
  );
};

export default Hero;
