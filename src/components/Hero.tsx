import React from 'react';
import styles from './Hero.module.css';

const Hero: React.FC = () => {
  return (
    <div className={styles.heroContainer}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>Welcome to Our Platform</h1>
        <p className={styles.heroText}>
          Discover amazing features and solutions for your needs.
        </p>
        <button className={styles.heroButton}>Get Started</button>
      </div>
    </div>
  );
};

export default Hero;
