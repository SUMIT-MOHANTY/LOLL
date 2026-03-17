import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import NavBarResponsive from '../NavBarResponsive';

// Mock window.matchMedia for responsive tests
window.matchMedia = window.matchMedia || function() {
  return {
    matches: false,
    addListener: function() {},
    removeListener: function() {}
  };
};

// Mock window.innerWidth
Object.defineProperty(window, 'innerWidth', {
  writable: true,
  configurable: true,
  value: 1024, // Default to desktop width
});

const mockLinks = [
  { name: 'Home', url: '/' },
  { name: 'About', url: '/about' }
];

const renderWithRouter = (ui: React.ReactElement) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

describe('NavBarResponsive Component', () => {
  test('renders navbar with links', () => {
    renderWithRouter(<NavBarResponsive links={mockLinks} />);
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
  });

  test('hamburger menu is hidden on desktop', () => {
    window.innerWidth = 1024;
    renderWithRouter(<NavBarResponsive links={mockLinks} />);
    const hamburgerButton = screen.getByLabelText('Toggle navigation menu');
    expect(hamburgerButton).toHaveStyle('display: none');
  });

  test('hamburger menu is visible on mobile', () => {
    window.innerWidth = 480;
    const triggerResize = () => window.dispatchEvent(new Event('resize'));
    renderWithRouter(<NavBarResponsive links={mockLinks} />);
    triggerResize();
    const hamburgerButton = screen.getByLabelText('Toggle navigation menu');
    expect(hamburgerButton).not.toHaveStyle('display: none');
  });

  test('clicking hamburger toggles menu visibility', () => {
    window.innerWidth = 480;
    renderWithRouter(<NavBarResponsive links={mockLinks} />);
    const hamburgerButton = screen.getByLabelText('Toggle navigation menu');
    const navMenu = screen.getByRole('navigation').querySelector('.navMenu');

    expect(navMenu).not.toHaveClass('active');
    fireEvent.click(hamburgerButton);
    expect(navMenu).toHaveClass('active');
  });
});
