import React from 'react';
import PropTypes from 'prop-types';
import styles from './Hero.module.css';

/**
 * Hero Component
 *
 * A visually impactful hero section for the landing page that includes
 * headline, subheading, and call-to-action elements.
 *
 * @param {Object} props - Component props
 * @param {string} props.title - Main headline text
 * @param {string} props.subtitle - Subheading text
 * @param {string} props.backgroundImage - URL for the background image
 * @param {string} props.ctaText - Call-to-action button text
 * @param {function} props.onCtaClick - Call-to-action button click handler
 * @param {Object} props.customStyles - Additional custom styles for the component
 */
const Hero = ({
  title = 'Welcome to Our Platform',
  subtitle = 'The innovative solution for your business needs',
  backgroundImage = '',
  ctaText = 'Get Started',
  onCtaClick = () => {},
  customStyles = {}
}) => {
  // Prepare background style based on provided image or default gradient
  const backgroundStyle = backgroundImage
    ? { backgroundImage: `url(${backgroundImage})` }
    : {};

  return (
    <section
      className={styles.heroContainer}
      style={{ ...backgroundStyle, ...customStyles }}
      aria-labelledby="heroTitle"
    >
      <div className={styles.heroContent}>
        <div className={styles.textContainer}>
          {/* Main heading with semantic h1 tag */}
          <h1 id="heroTitle" className={styles.heroTitle}>
            {title}
          </h1>

          {/* Subheading with semantic p tag */}
          <p className={styles.heroSubtitle}>
            {subtitle}
          </p>

          {/* Call-to-action button */}
          <div className={styles.ctaContainer}>
            <button
              onClick={onCtaClick}
              className={styles.ctaButton}
              aria-label={ctaText}
            >
              {ctaText}
            </button>
          </div>
        </div>
      </div>

      {/* Optional overlay to ensure text readability on any background */}
      <div className={styles.overlay}></div>
    </section>
  );
};

// PropTypes validation for component props
Hero.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  backgroundImage: PropTypes.string,
  ctaText: PropTypes.string,
  onCtaClick: PropTypes.func,
  customStyles: PropTypes.object
};

export default Hero;
