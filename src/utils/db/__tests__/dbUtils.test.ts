import { Database, UserRole, DatabaseError, DatabaseErrorCode } from '../dbUtils';

describe('Database Utility', () => {
  let db: Database;

  beforeEach(() => {
    db = new Database('test://localhost/testdb');
  });

  test('should connect successfully', async () => {
    await expect(db.connect()).resolves.not.toThrow();
  });

  test('should disconnect successfully', async () => {
    await db.connect();
    await expect(db.disconnect()).resolves.not.toThrow();
  });

  test('should retrieve users', async () => {
    await db.connect();
    const users = await db.getUsers();

    expect(users).toBeInstanceOf(Array);
    expect(users.length).toBeGreaterThan(0);
    expect(users[0]).toHaveProperty('id');
    expect(users[0]).toHaveProperty('name');
    expect(users[0]).toHaveProperty('email');
    expect(users[0]).toHaveProperty('role');
  });

  test('should filter users by role', async () => {
    await db.connect();
    const adminUsers = await db.getUsers(UserRole.ADMIN);

    expect(adminUsers).toBeInstanceOf(Array);
    expect(adminUsers.every(user => user.role === UserRole.ADMIN)).toBe(true);
  });

  test('should get user by ID', async () => {
    await db.connect();
    const user = await db.getUserById('1');

    expect(user).not.toBeNull();
    expect(user?.id).toBe('1');
  });

  test('should return null for non-existent user ID', async () => {
    await db.connect();
    const user = await db.getUserById('999');

    expect(user).toBeNull();
  });

  test('should begin transaction', async () => {
    await db.connect();
    const transaction = await db.beginTransaction();

    expect(transaction).toHaveProperty('commit');
    expect(transaction).toHaveProperty('rollback');
  });

  test('should throw error when querying without connection', async () => {
    await expect(db.getUsers()).rejects.toThrow(DatabaseError);
  });
});
