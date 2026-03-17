import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NavBar from '../NavBar';

test('renders navigation link to home', () => {
  render(
    <MemoryRouter>
      <NavBar />
    </MemoryRouter>
  );
  const link = screen.getByRole('link', { name: /home/i });
  expect(link).toBeInTheDocument();
  expect(link).toHaveAttribute('href', '/');
});
