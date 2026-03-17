import { render, screen } from '@testing-library/react';
import Hero from '../Hero';

describe('Hero component', () => {
  it('renders the hero section with title and button', () => {
    render(<Hero />);

    expect(screen.getByText(/Welcome to Our Platform/i)).toBeInTheDocument();
    expect(screen.getByText(/Discover amazing features/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Get Started/i })).toBeInTheDocument();
  });
});
