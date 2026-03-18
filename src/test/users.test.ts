import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { mockUsers, authService } from '../app/data/users';

describe('Users Data', () => {
  it('should have mock users array defined', () => {
    expect(mockUsers).toBeDefined();
    expect(Array.isArray(mockUsers)).toBe(true);
  });

  it('should have at least one user', () => {
    expect(mockUsers.length).toBeGreaterThan(0);
  });

  it('should have required fields in each user', () => {
    mockUsers.forEach((user) => {
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('email');
      expect(user).toHaveProperty('fullName');
      expect(user).toHaveProperty('phone');
      expect(user).toHaveProperty('addresses');
      expect(user).toHaveProperty('preferences');
    });
  });

  it('should have valid email format', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    mockUsers.forEach((user) => {
      expect(user.email).toMatch(emailRegex);
    });
  });

  it('should have at least one address per user', () => {
    mockUsers.forEach((user) => {
      expect(Array.isArray(user.addresses)).toBe(true);
      expect(user.addresses.length).toBeGreaterThan(0);
    });
  });

  it('should have valid user preferences', () => {
    mockUsers.forEach((user) => {
      expect(user.preferences).toHaveProperty('newsletter');
      expect(user.preferences).toHaveProperty('notifications');
      expect(user.preferences).toHaveProperty('theme');
      expect(['light', 'dark']).toContain(user.preferences.theme);
    });
  });

  it('should have required address fields', () => {
    mockUsers.forEach((user) => {
      user.addresses.forEach((address) => {
        expect(address).toHaveProperty('id');
        expect(address).toHaveProperty('fullName');
        expect(address).toHaveProperty('city');
        expect(address).toHaveProperty('state');
        expect(address).toHaveProperty('zipCode');
      });
    });
  });
});

describe('Auth Service', () => {
  let initialUserCount: number;

  beforeEach(() => {
    initialUserCount = mockUsers.length;
    // Clear localStorage before each test
    localStorage.clear();
  });

  afterEach(() => {
    // Clean up any added users
    while (mockUsers.length > initialUserCount) {
      mockUsers.pop();
    }
    localStorage.clear();
  });

  describe('login', () => {
    it('should login successfully with valid credentials', async () => {
      const user = await authService.login('john.doe@example.com', 'password123');
      expect(user).toBeDefined();
      expect(user.email).toBe('john.doe@example.com');
      expect(user.fullName).toBe('John Doe');
    });

    it('should fail login with invalid email', async () => {
      await expect(
        authService.login('nonexistent@example.com', 'password123')
      ).rejects.toThrow('Invalid credentials');
    });

    it('should fail login with short password', async () => {
      await expect(
        authService.login('john.doe@example.com', '123')
      ).rejects.toThrow('Invalid credentials');
    });

    it('should fail login with empty password', async () => {
      await expect(
        authService.login('john.doe@example.com', '')
      ).rejects.toThrow('Invalid credentials');
    });
  });

  describe('signup', () => {
    it('should create new user successfully', async () => {
      const newUser = await authService.signup({
        fullName: 'Jane Doe',
        email: 'jane.doe@example.com',
        phone: '+1 (555) 999-9999',
        password: 'securepass123',
      });

      expect(newUser).toBeDefined();
      expect(newUser.email).toBe('jane.doe@example.com');
      expect(newUser.fullName).toBe('Jane Doe');
      expect(newUser.phone).toBe('+1 (555) 999-9999');
      expect(newUser.addresses).toEqual([]);
      expect(newUser.preferences.newsletter).toBe(true);
      expect(newUser.preferences.notifications).toBe(true);
      expect(newUser.preferences.theme).toBe('light');
    });

    it('should add new user to mockUsers array', async () => {
      const countBefore = mockUsers.length;
      await authService.signup({
        fullName: 'Test User',
        email: 'test@example.com',
        phone: '+1 (555) 111-1111',
        password: 'password123',
      });
      expect(mockUsers.length).toBe(countBefore + 1);
    });

    it('should fail signup if user already exists', async () => {
      await expect(
        authService.signup({
          fullName: 'John Doe',
          email: 'john.doe@example.com',
          phone: '+1 (555) 123-4567',
          password: 'password123',
        })
      ).rejects.toThrow('User already exists');
    });

    it('should fail signup if email already exists', async () => {
      await expect(
        authService.signup({
          fullName: 'Different Name',
          email: 'sarah.smith@example.com',
          phone: '+1 (555) 000-0000',
          password: 'password123',
        })
      ).rejects.toThrow('User already exists');
    });

    it('should set correct avatar for new user', async () => {
      const newUser = await authService.signup({
        fullName: 'Avatar User',
        email: 'avatar@example.com',
        phone: '+1 (555) 777-7777',
        password: 'password123',
      });
      expect(newUser.avatar).toContain('https://i.pravatar.cc/150?img=');
    });

    it('should set createdAt timestamp', async () => {
      const beforeSignup = new Date();
      const newUser = await authService.signup({
        fullName: 'Timestamp User',
        email: 'timestamp@example.com',
        phone: '+1 (555) 888-8888',
        password: 'password123',
      });
      const afterSignup = new Date();
      
      const createdAt = new Date(newUser.createdAt);
      expect(createdAt.getTime()).toBeGreaterThanOrEqual(beforeSignup.getTime());
      expect(createdAt.getTime()).toBeLessThanOrEqual(afterSignup.getTime());
    });
  });

  describe('logout', () => {
    it('should complete without error', async () => {
      await expect(authService.logout()).resolves.toBeUndefined();
    });
  });

  describe('getCurrentUser', () => {
    it('should return null when no user in localStorage', async () => {
      const user = await authService.getCurrentUser();
      expect(user).toBeNull();
    });

    it('should return user from localStorage', async () => {
      const testUser = { id: 1, email: 'test@example.com', fullName: 'Test' };
      localStorage.setItem('currentUser', JSON.stringify(testUser));
      
      const user = await authService.getCurrentUser();
      expect(user).toEqual(testUser);
    });

    it('should parse JSON correctly', async () => {
      const complex = {
        id: 42,
        email: 'complex@example.com',
        fullName: 'Complex User',
        nested: { key: 'value' },
      };
      localStorage.setItem('currentUser', JSON.stringify(complex));
      
      const user = await authService.getCurrentUser();
      expect(user).toEqual(complex);
      expect(user.nested.key).toBe('value');
    });
  });

  describe('updateUser', () => {
    it('should update user successfully', async () => {
      const updatedUser = await authService.updateUser(1, {
        fullName: 'Updated Name',
      });
      
      expect(updatedUser.id).toBe(1);
      expect(updatedUser.fullName).toBe('Updated Name');
      expect(updatedUser.email).toBe('john.doe@example.com');
    });

    it('should merge partial updates', async () => {
      const originalEmail = mockUsers[0].email;
      await authService.updateUser(1, {
        fullName: 'New Name',
        phone: '+1 (555) 555-5555',
      });
      
      const updated = mockUsers.find(u => u.id === 1);
      expect(updated?.fullName).toBe('New Name');
      expect(updated?.phone).toBe('+1 (555) 555-5555');
      expect(updated?.email).toBe(originalEmail);
    });

    it('should throw error for non-existent user', async () => {
      await expect(
        authService.updateUser(99999, { fullName: 'Ghost' })
      ).rejects.toThrow('User not found');
    });

    it('should return updated user object', async () => {
      const result = await authService.updateUser(2, {
        fullName: 'Updated Sarah',
      });
      
      expect(result).toBeDefined();
      expect(result.id).toBe(2);
      expect(result.fullName).toBe('Updated Sarah');
    });

    it('should persist changes to mockUsers array', async () => {
      const newTheme: 'dark' = 'dark';
      await authService.updateUser(1, {
        preferences: {
          newsletter: false,
          notifications: false,
          theme: newTheme,
        },
      });
      
      const user = mockUsers.find(u => u.id === 1);
      expect(user?.preferences.theme).toBe('dark');
      expect(user?.preferences.newsletter).toBe(false);
    });
  });
});
