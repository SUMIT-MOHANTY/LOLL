import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

describe('Router', () => {
  it('should render the HomePage on the root route', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    // Check for elements that should be on the HomePage
    expect(screen.getByText(/Welcome to Our Platform/i)).toBeInTheDocument();
  });
});
