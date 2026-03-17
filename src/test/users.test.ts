import { describe, it, expect } from 'vitest';
import { mockUsers } from '../app/data/users';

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
