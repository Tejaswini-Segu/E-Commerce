export interface User {
  id: number;
  email: string;
  fullName: string;
  phone: string;
  avatar?: string;
  createdAt: string;
  addresses: Address[];
  preferences: UserPreferences;
}

export interface Address {
  id: number;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
}

export interface UserPreferences {
  newsletter: boolean;
  notifications: boolean;
  theme: 'light' | 'dark';
}

export const mockUsers: User[] = [
  {
    id: 1,
    email: 'john.doe@example.com',
    fullName: 'John Doe',
    phone: '+1 (555) 123-4567',
    avatar: 'https://i.pravatar.cc/150?img=12',
    createdAt: '2025-01-15T10:00:00Z',
    addresses: [
      {
        id: 1,
        fullName: 'John Doe',
        phone: '+1 (555) 123-4567',
        addressLine1: '123 Main Street',
        addressLine2: 'Apt 4B',
        city: 'San Francisco',
        state: 'California',
        zipCode: '94102',
        isDefault: true,
      },
    ],
    preferences: {
      newsletter: true,
      notifications: true,
      theme: 'light',
    },
  },
  {
    id: 2,
    email: 'sarah.smith@example.com',
    fullName: 'Sarah Smith',
    phone: '+1 (555) 987-6543',
    avatar: 'https://i.pravatar.cc/150?img=45',
    createdAt: '2025-02-20T14:30:00Z',
    addresses: [
      {
        id: 2,
        fullName: 'Sarah Smith',
        phone: '+1 (555) 987-6543',
        addressLine1: '456 Oak Avenue',
        city: 'Los Angeles',
        state: 'California',
        zipCode: '90001',
        isDefault: true,
      },
    ],
    preferences: {
      newsletter: false,
      notifications: true,
      theme: 'light',
    },
  },
];

// Helper function to simulate API delay
export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock authentication service
export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    await delay(1000); // Simulate network delay
    const user = mockUsers.find(u => u.email === email);
    if (user && password.length >= 6) {
      return user;
    }
    throw new Error('Invalid credentials');
  },

  signup: async (data: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }): Promise<User> => {
    await delay(1000);
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === data.email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    const newUser: User = {
      id: mockUsers.length + 1,
      email: data.email,
      fullName: data.fullName,
      phone: data.phone,
      avatar: `https://i.pravatar.cc/150?img=${mockUsers.length + 1}`,
      createdAt: new Date().toISOString(),
      addresses: [],
      preferences: {
        newsletter: true,
        notifications: true,
        theme: 'light',
      },
    };

    mockUsers.push(newUser);
    return newUser;
  },

  logout: async (): Promise<void> => {
    await delay(500);
  },

  getCurrentUser: async (): Promise<User | null> => {
    await delay(500);
    const userJson = localStorage.getItem('currentUser');
    return userJson ? JSON.parse(userJson) : null;
  },

  updateUser: async (userId: number, updates: Partial<User>): Promise<User> => {
    await delay(800);
    const userIndex = mockUsers.findIndex(u => u.id === userId);
    if (userIndex === -1) {
      throw new Error('User not found');
    }
    mockUsers[userIndex] = { ...mockUsers[userIndex], ...updates };
    return mockUsers[userIndex];
  },
};
