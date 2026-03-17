import { render, screen } from '@testing-library/react';
import Hero from '../Hero';

test('renders hero title', () => {
  render(<Hero />);
  expect(screen.getByRole('heading', { name: /welcome to lkofrontend/i })).toBeInTheDocument();
});
