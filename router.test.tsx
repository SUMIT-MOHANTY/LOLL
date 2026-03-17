import React from 'react';
import { render, screen } from '@testing-library/react';
import { RouterProvider } from 'react-router-dom';
import { createMemoryRouter } from 'react-router-dom';
import { expect, test, describe } from 'vitest';
import HomePage from './HomePage';
import App from './App';

describe('Router', () => {
  test('renders home page on root route', () => {
    // Create a test router with a specific initial entry
    const router = createMemoryRouter(
      [
        {
          path: '/',
          element: <App />,
          children: [{ index: true, element: <HomePage /> }],
        },
      ],
      { initialEntries: ['/'] }
    );

    render(<RouterProvider router={router} />);

    // Assert that the home page content is rendered
    expect(screen.getByText(/Welcome to our HomePage/i)).toBeInTheDocument();
  });
});
