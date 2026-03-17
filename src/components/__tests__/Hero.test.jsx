import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Hero from '../Hero';

describe('Hero Component', () => {
  test('renders the hero title', () => {
    render(<Hero />);
    const titleElement = screen.getByRole('heading', { level: 1 });
    expect(titleElement).toBeInTheDocument();
  });

  test('renders the hero description', () => {
    render(<Hero />);
    const descriptionElement = screen.getByText(/welcome to our platform/i);
    expect(descriptionElement).toBeInTheDocument();
  });

  test('renders a call-to-action button', () => {
    render(<Hero />);
    const buttonElement = screen.getByRole('button');
    expect(buttonElement).toBeInTheDocument();
    expect(buttonElement).toHaveTextContent(/get started/i);
  });

  test('has the correct CSS classes applied', () => {
    render(<Hero />);
    const heroElement = screen.getByTestId('hero-section');
    expect(heroElement).toHaveClass('hero');
  });

  test('renders the hero image', () => {
    render(<Hero />);
    const imageElement = screen.getByAltText(/hero image/i);
    expect(imageElement).toBeInTheDocument();
    expect(imageElement).toHaveAttribute('src');
  });
});
