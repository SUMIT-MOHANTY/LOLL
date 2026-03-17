import React from 'react';
import styles from './Hero.module.css';

const Hero: React.FC = () => (
  <section className={styles.hero}>
    <h1>Welcome to lkofrontend</h1>
    <p>This is a minimal landing page built with Vite + React.</p>
  </section>
);

export default Hero;
