import React, { useState, useEffect } from 'react';
import db, { User, UserRole, DatabaseError } from '../../utils/db/dbUtils';
import { createLogger } from '../../utils/logger';

const logger = createLogger('UserList');

interface UserListProps {
  role?: UserRole;
  onUserSelected?: (user: User) => void;
}

const UserList: React.FC<UserListProps> = ({ role, onUserSelected }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [connected, setConnected] = useState<boolean>(false);

  useEffect(() => {
    const initializeDatabase = async () => {
      try {
        await db.connect();
        setConnected(true);
        fetchUsers();
      } catch (err) {
        const error = err as DatabaseError;
        logger.error('Failed to connect to database', error);
        setError(`Database connection error: ${error.message}`);
        setLoading(false);
      }
    };

    initializeDatabase();

    return () => {
      // Clean up connection when component unmounts
      const cleanup = async () => {
        if (connected) {
          try {
            await db.disconnect();
          } catch (err) {
            logger.error('Error during database disconnect', err as Error);
          }
        }
      };
      cleanup();
    };
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedUsers = await db.getUsers(role);
      setUsers(fetchedUsers);
      logger.info(`Successfully loaded ${fetchedUsers.length} users`);
    } catch (err) {
      const error = err as DatabaseError;
      logger.error('Failed to fetch users', error);
      setError(`Error loading users: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleUserClick = (user: User) => {
    if (onUserSelected) {
      onUserSelected(user);
    }
  };

  const getRoleBadgeClass = (role: UserRole): string => {
    switch (role) {
      case UserRole.ADMIN:
        return 'badge-admin';
      case UserRole.USER:
        return 'badge-user';
      case UserRole.GUEST:
        return 'badge-guest';
      default:
        return 'badge-default';
    }
  };

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={fetchUsers} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="user-list" data-testid="user-list">
      <h2>Users {role ? `(${role})` : ''}</h2>
      {users.length === 0 ? (
        <p className="no-users">No users found</p>
      ) : (
        <ul className="users">
          {users.map((user) => (
            <li
              key={user.id}
              className="user-item"
              onClick={() => handleUserClick(user)}
            >
              <div className="user-info">
                <h3>{user.name}</h3>
                <p className="user-email">{user.email}</p>
              </div>
              <span className={`role-badge ${getRoleBadgeClass(user.role)}`}>
                {user.role}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserList;
