import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter, MemoryRouter, Routes, Route } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import NavBar from '../NavBar';

// Mock components for testing navigation
const HomePage = () => <div data-testid="home-page">Home Page</div>;
const AboutPage = () => <div data-testid="about-page">About Page</div>;
const ContactPage = () => <div data-testid="contact-page">Contact Page</div>;

// Setup mock for matchMedia for responsive tests
beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
});

afterEach(() => {
  vi.clearAllMocks();
});

describe('NavBar Component', () => {
  test('renders NavBar component correctly', () => {
    render(
      <BrowserRouter>
        <NavBar />
      </BrowserRouter>
    );

    // Verify the logo is present
    expect(screen.getByAltText(/logo/i) || screen.getByRole('img')).toBeInTheDocument();

    // Verify navigation links are present
    expect(screen.getByText(/home/i)).toBeInTheDocument();
    expect(screen.getByText(/about/i)).toBeInTheDocument();
    expect(screen.getByText(/contact/i)).toBeInTheDocument();
  });

  test('hamburger menu icon toggles mobile menu when clicked', async () => {
    const user = userEvent.setup();

    render(
      <BrowserRouter>
        <NavBar />
      </BrowserRouter>
    );

    // Find the hamburger menu button (it might be identified in various ways)
    const hamburgerButton = screen.getByRole('button', { name: /menu/i }) ||
                           screen.getByLabelText(/toggle menu/i) ||
                           screen.getByTestId('hamburger-icon');

    // Initially, mobile menu should be closed
    const mobileMenuBefore = screen.queryByTestId('mobile-menu');
    expect(mobileMenuBefore).not.toBeVisible();

    // Click the hamburger icon to open the menu
    await user.click(hamburgerButton);

    // Wait for the mobile menu to appear/become visible
    await waitFor(() => {
      const mobileMenuAfter = screen.getByTestId('mobile-menu');
      expect(mobileMenuAfter).toBeVisible();
    });

    // Click again to close the menu
    await user.click(hamburgerButton);

    // Wait for the mobile menu to disappear/become hidden
    await waitFor(() => {
      const mobileMenuAfterClose = screen.getByTestId('mobile-menu');
      expect(mobileMenuAfterClose).not.toBeVisible();
    });
  });

  test('clicking outside the menu closes the mobile menu', async () => {
    const user = userEvent.setup();

    render(
      <BrowserRouter>
        <div data-testid="outside-element">Outside Content</div>
        <NavBar />
      </BrowserRouter>
    );

    // Find and click the hamburger menu to open mobile menu
    const hamburgerButton = screen.getByRole('button', { name: /menu/i }) ||
                           screen.getByLabelText(/toggle menu/i) ||
                           screen.getByTestId('hamburger-icon');

    await user.click(hamburgerButton);

    // Wait for mobile menu to appear
    await waitFor(() => {
      const mobileMenu = screen.getByTestId('mobile-menu');
      expect(mobileMenu).toBeVisible();
    });

    // Click outside the menu
    const outsideElement = screen.getByTestId('outside-element');
    await user.click(outsideElement);

    // Menu should close
    await waitFor(() => {
      const mobileMenu = screen.getByTestId('mobile-menu');
      expect(mobileMenu).not.toBeVisible();
    });
  });

  test('navigation links route to correct destinations', async () => {
    const user = userEvent.setup();

    // Render with MemoryRouter to control the routing
    render(
      <MemoryRouter initialEntries={['/']}>
        <NavBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </MemoryRouter>
    );

    // Verify we're on the home page initially
    expect(screen.getByTestId('home-page')).toBeInTheDocument();

    // Click the About link and verify navigation
    const aboutLink = screen.getByText(/about/i);
    await user.click(aboutLink);

    // Verify we've navigated to the About page
    expect(screen.getByTestId('about-page')).toBeInTheDocument();

    // Click the Contact link and verify navigation
    const contactLink = screen.getByText(/contact/i);
    await user.click(contactLink);

    // Verify we've navigated to the Contact page
    expect(screen.getByTestId('contact-page')).toBeInTheDocument();

    // Navigate back to home
    const homeLink = screen.getByText(/home/i);
    await user.click(homeLink);

    // Verify we've returned to the Home page
    expect(screen.getByTestId('home-page')).toBeInTheDocument();
  });

  test('mobile menu links also route to correct destinations', async () => {
    const user = userEvent.setup();

    // Mock window.matchMedia to simulate mobile viewport
    window.matchMedia = vi.fn().mockImplementation(query => ({
      matches: true, // This will simulate a mobile viewport
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    // Render with MemoryRouter to control the routing
    render(
      <MemoryRouter initialEntries={['/']}>
        <NavBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </MemoryRouter>
    );

    // Open the mobile menu
    const hamburgerButton = screen.getByRole('button', { name: /menu/i }) ||
                           screen.getByLabelText(/toggle menu/i) ||
                           screen.getByTestId('hamburger-icon');

    await user.click(hamburgerButton);

    // Wait for mobile menu to appear
    await waitFor(() => {
      const mobileMenu = screen.getByTestId('mobile-menu');
      expect(mobileMenu).toBeVisible();
    });

    // Click the About link in the mobile menu and verify navigation
    const mobileAboutLink = screen.getAllByText(/about/i)[0]; // Get the first About link (likely in mobile menu)
    await user.click(mobileAboutLink);

    // Verify we've navigated to the About page
    expect(screen.getByTestId('about-page')).toBeInTheDocument();

    // Menu should close after navigation
    await waitFor(() => {
      const mobileMenu = screen.getByTestId('mobile-menu');
      expect(mobileMenu).not.toBeVisible();
    });
  });

  test('logo click navigates to home page', async () => {
    const user = userEvent.setup();

    // Render with MemoryRouter starting at a non-home page
    render(
      <MemoryRouter initialEntries={['/about']}>
        <NavBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </MemoryRouter>
    );

    // Verify we're on the about page initially
    expect(screen.getByTestId('about-page')).toBeInTheDocument();

    // Click the logo
    const logo = screen.getByAltText(/logo/i) || screen.getByRole('img');
    await user.click(logo);

    // Verify we've navigated to the home page
    expect(screen.getByTestId('home-page')).toBeInTheDocument();
  });
});
