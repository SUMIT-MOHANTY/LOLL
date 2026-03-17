import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import UserList from '../UserList';
import db, { UserRole } from '../../../utils/db/dbUtils';

// Mock the database utility
jest.mock('../../../utils/db/dbUtils', () => {
  const mockDb = {
    connect: jest.fn().mockResolvedValue(undefined),
    disconnect: jest.fn().mockResolvedValue(undefined),
    getUsers: jest.fn().mockResolvedValue([
      { id: '1', name: 'Admin User', email: 'admin@example.com', role: 'ADMIN' },
      { id: '2', name: 'Regular User', email: 'user@example.com', role: 'USER' },
      { id: '3', name: 'Guest User', email: 'guest@example.com', role: 'GUEST' }
    ])
  };

  const originalModule = jest.requireActual('../../../utils/db/dbUtils');
  return {
    __esModule: true,
    default: mockDb,
    UserRole: originalModule.UserRole,
    DatabaseError: originalModule.DatabaseError,
    DatabaseErrorCode: originalModule.DatabaseErrorCode
  };
});

describe('UserList Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('connects to database on mount', async () => {
    render(<UserList />);
    await waitFor(() => expect(db.connect).toHaveBeenCalledTimes(1));
  });

  test('disconnects from database on unmount', async () => {
    const { unmount } = render(<UserList />);
    unmount();
    await waitFor(() => expect(db.disconnect).toHaveBeenCalledTimes(1));
  });

  test('displays loading state initially', () => {
    render(<UserList />);
    expect(screen.getByText(/loading users/i)).toBeInTheDocument();
  });

  test('renders users after loading', async () => {
    render(<UserList />);

    await waitFor(() => expect(db.getUsers).toHaveBeenCalledTimes(1));

    expect(screen.getByText('Admin User')).toBeInTheDocument();
    expect(screen.getByText('Regular User')).toBeInTheDocument();
    expect(screen.getByText('Guest User')).toBeInTheDocument();
  });

  test('filters users by role', async () => {
    // Setup mock to return only admin users
    (db.getUsers as jest.Mock).mockResolvedValueOnce([
      { id: '1', name: 'Admin User', email: 'admin@example.com', role: 'ADMIN' }
    ]);

    render(<UserList role={UserRole.ADMIN} />);

    await waitFor(() => {
      expect(db.getUsers).toHaveBeenCalledWith(UserRole.ADMIN);
      expect(screen.getByText('Admin User')).toBeInTheDocument();
      expect(screen.queryByText('Regular User')).not.toBeInTheDocument();
    });
  });

  test('shows error message when database fetch fails', async () => {
    const errorMessage = 'Database connection failed';
    (db.getUsers as jest.Mock).mockRejectedValueOnce(new Error(errorMessage));

    render(<UserList />);

    await waitFor(() => {
      expect(screen.getByText(/error loading users/i)).toBeInTheDocument();
    });
  });

  test('calls onUserSelected when user is clicked', async () => {
    const mockOnUserSelected = jest.fn();

    render(<UserList onUserSelected={mockOnUserSelected} />);

    await waitFor(() => screen.getByText('Admin User'));

    fireEvent.click(screen.getByText('Admin User'));

    expect(mockOnUserSelected).toHaveBeenCalledWith(
      expect.objectContaining({ id: '1', name: 'Admin User' })
    );
  });
});
