import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <h1 className={styles.title}>Welcome to Our Platform</h1>
        <p className={styles.subtitle}>
          Discover amazing features and services designed just for you.
        </p>
        <button className={styles.ctaButton}>Get Started</button>
      </div>
    </section>
  );
};

export default Hero;
