import NavBarResponsive from './NavBarResponsive';

/**
 * NavBar component that displays the site navigation
 *
 * @returns Navigation bar component
 */
const NavBar: React.FC = () => {
  // Sample navigation links
  const navLinks = [
    { name: 'Home', url: '/' },
    { name: 'Features', url: '/features' },
    { name: 'Pricing', url: '/pricing' },
    { name: 'About', url: '/about' },
    { name: 'Contact', url: '/contact' }
  ];

  return <NavBarResponsive links={navLinks} />;
};

export default NavBar;
