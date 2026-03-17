/**
 * Bulletproof Database Utility
 * Provides robust database operations with comprehensive error handling
 */
import { createLogger } from '../logger';

const logger = createLogger('Database');

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
  GUEST = 'GUEST',
}

export enum DatabaseErrorCode {
  CONNECTION_ERROR = 'CONNECTION_ERROR',
  QUERY_ERROR = 'QUERY_ERROR',
  TRANSACTION_ERROR = 'TRANSACTION_ERROR',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  PERMISSION_ERROR = 'PERMISSION_ERROR',
  NOT_FOUND = 'NOT_FOUND',
}

export class DatabaseError extends Error {
  code: DatabaseErrorCode;
  details?: any;

  constructor(code: DatabaseErrorCode, message: string, details?: any) {
    super(message);
    this.name = 'DatabaseError';
    this.code = code;
    this.details = details;
  }
}

export interface Transaction {
  commit: () => Promise<void>;
  rollback: () => Promise<void>;
}

export interface QueryOptions {
  transaction?: Transaction;
  timeout?: number;
  retryCount?: number;
}

export class Database {
  private connected: boolean = false;
  private connectionString: string;

  constructor(connectionString: string) {
    this.connectionString = connectionString;
  }

  async connect(): Promise<void> {
    try {
      logger.info('Connecting to database...');
      // Simulated connection logic
      this.connected = true;
      logger.info('Database connection established successfully');
    } catch (error) {
      logger.error('Failed to connect to database', error as Error);
      this.connected = false;
      throw new DatabaseError(
        DatabaseErrorCode.CONNECTION_ERROR,
        'Failed to connect to database',
        error
      );
    }
  }

  async disconnect(): Promise<void> {
    try {
      logger.info('Disconnecting from database...');
      // Simulated disconnection logic
      this.connected = false;
      logger.info('Database disconnected successfully');
    } catch (error) {
      logger.error('Error disconnecting from database', error as Error);
      throw new DatabaseError(
        DatabaseErrorCode.CONNECTION_ERROR,
        'Failed to disconnect from database',
        error
      );
    }
  }

  async query<T>(sql: string, params: any[] = [], options: QueryOptions = {}): Promise<T[]> {
    this.ensureConnected();

    const timeout = options.timeout || 30000; // 30 seconds default
    const retryCount = options.retryCount || 0;

    try {
      logger.debug(`Executing query: ${sql}`, { params });

      // Simulated query execution
      const mockResult = this.mockQueryResult<T>(sql);

      logger.debug('Query executed successfully');
      return mockResult;
    } catch (error) {
      logger.error(`Query failed: ${sql}`, error as Error, { params });

      if (retryCount > 0) {
        logger.info(`Retrying query, attempts remaining: ${retryCount}`);
        return this.query<T>(sql, params, {
          ...options,
          retryCount: retryCount - 1
        });
      }

      throw new DatabaseError(
        DatabaseErrorCode.QUERY_ERROR,
        'Database query failed',
        { sql, params, error }
      );
    }
  }

  async beginTransaction(): Promise<Transaction> {
    this.ensureConnected();

    logger.debug('Beginning transaction');

    // Simulated transaction
    return {
      commit: async () => {
        logger.debug('Transaction committed');
      },
      rollback: async () => {
        logger.debug('Transaction rolled back');
      }
    };
  }

  async getUsers(role?: UserRole): Promise<User[]> {
    try {
      const sql = role
        ? 'SELECT * FROM users WHERE role = ?'
        : 'SELECT * FROM users';

      const params = role ? [role] : [];
      return this.query<User>(sql, params);
    } catch (error) {
      logger.error('Failed to get users', error as Error);
      throw new DatabaseError(
        DatabaseErrorCode.QUERY_ERROR,
        'Failed to retrieve users',
        error
      );
    }
  }

  async getUserById(id: string): Promise<User | null> {
    try {
      const users = await this.query<User>('SELECT * FROM users WHERE id = ?', [id]);
      return users.length > 0 ? users[0] : null;
    } catch (error) {
      logger.error(`Failed to get user by ID: ${id}`, error as Error);
      throw new DatabaseError(
        DatabaseErrorCode.QUERY_ERROR,
        `Failed to retrieve user with ID: ${id}`,
        error
      );
    }
  }

  private ensureConnected(): void {
    if (!this.connected) {
      logger.error('Database operation attempted before connection established');
      throw new DatabaseError(
        DatabaseErrorCode.CONNECTION_ERROR,
        'Not connected to database'
      );
    }
  }

  // Mock implementation for testing/demo purposes
  private mockQueryResult<T>(sql: string): T[] {
    if (sql.includes('users')) {
      return [
        { id: '1', name: 'Admin User', email: 'admin@example.com', role: UserRole.ADMIN },
        { id: '2', name: 'Regular User', email: 'user@example.com', role: UserRole.USER },
        { id: '3', name: 'Guest User', email: 'guest@example.com', role: UserRole.GUEST }
      ] as unknown as T[];
    }
    return [] as T[];
  }
}

// Create and export database instance with default connection
const db = new Database(process.env.DATABASE_URL || 'mock://localhost:5432/db');

export default db;
