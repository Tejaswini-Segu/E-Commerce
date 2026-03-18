# API Integration Guide

## Overview

This guide explains how to integrate this eCommerce frontend with a backend API. Currently, the application uses mock data and services. This document provides patterns for migrating to a real backend.

---

## Current Architecture (Mock)

### Data Layer Flow

```
Mock Data (TypeScript)
         ↓
API Service Layer
         ↓
React Context (State Management)
         ↓
Components
         ↓
UI/Events
```

### Mock Services Location

- **Products**: `src/app/data/products.ts`
- **Users**: `src/app/data/users.ts`
- **Orders**: `src/app/data/orders.ts`

---

## Service Layer Pattern

### Current Mock Implementation

```tsx
// src/app/data/services/productService.ts
export const productService = {
  async getProducts(): Promise<Product[]> {
    // Currently returns mock data
    return products;
  },

  async getProduct(id: number): Promise<Product> {
    return products.find(p => p.id === id) || null;
  },
};
```

---

## Migration to Real API

### Step 1: Create API Client

Create a new file: `src/app/api/client.ts`

```tsx
import axios, { AxiosInstance, AxiosError } from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Handle unauthorized - redirect to login
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;
```

### Step 2: Create API Endpoints

Create: `src/app/api/endpoints/products.ts`

```tsx
import apiClient from '../client';
import { Product } from '../../data/products';

interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}

export const productEndpoints = {
  // Get all products with filters
  async getProducts(filters?: ProductFilters): Promise<Product[]> {
    try {
      const response = await apiClient.get('/products', { params: filters });
      return response.data;
    } catch (error) {
      console.error('Failed to fetch products:', error);
      throw error;
    }
  },

  // Get single product
  async getProduct(id: number): Promise<Product> {
    try {
      const response = await apiClient.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch product ${id}:`, error);
      throw error;
    }
  },

  // Search products
  async searchProducts(query: string): Promise<Product[]> {
    try {
      const response = await apiClient.get('/products/search', { 
        params: { q: query } 
      });
      return response.data;
    } catch (error) {
      console.error('Search failed:', error);
      throw error;
    }
  },

  // Get related products
  async getRelatedProducts(productId: number): Promise<Product[]> {
    try {
      const response = await apiClient.get(`/products/${productId}/related`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch related products:', error);
      return [];
    }
  },
};

export default productEndpoints;
```

### Step 3: Create Cart API Service

Create: `src/app/api/endpoints/cart.ts`

```tsx
import apiClient from '../client';
import { CartItem } from '../../types/cart';

export const cartEndpoints = {
  // Get user's cart
  async getCart(): Promise<CartItem[]> {
    try {
      const response = await apiClient.get('/cart');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch cart:', error);
      throw error;
    }
  },

  // Add item to cart
  async addToCart(productId: number, quantity: number): Promise<CartItem> {
    try {
      const response = await apiClient.post('/cart/items', {
        productId,
        quantity,
      });
      return response.data;
    } catch (error) {
      console.error('Failed to add to cart:', error);
      throw error;
    }
  },

  // Update cart item quantity
  async updateCartItem(
    cartItemId: number,
    quantity: number
  ): Promise<CartItem> {
    try {
      const response = await apiClient.patch(`/cart/items/${cartItemId}`, {
        quantity,
      });
      return response.data;
    } catch (error) {
      console.error('Failed to update cart item:', error);
      throw error;
    }
  },

  // Remove item from cart
  async removeFromCart(cartItemId: number): Promise<void> {
    try {
      await apiClient.delete(`/cart/items/${cartItemId}`);
    } catch (error) {
      console.error('Failed to remove from cart:', error);
      throw error;
    }
  },

  // Clear entire cart
  async clearCart(): Promise<void> {
    try {
      await apiClient.delete('/cart');
    } catch (error) {
      console.error('Failed to clear cart:', error);
      throw error;
    }
  },
};

export default cartEndpoints;
```

### Step 4: Create Orders API Service

Create: `src/app/api/endpoints/orders.ts`

```tsx
import apiClient from '../client';
import { Order, CreateOrderDTO } from '../../types/order';

export const orderEndpoints = {
  // Create new order
  async createOrder(data: CreateOrderDTO): Promise<Order> {
    try {
      const response = await apiClient.post('/orders', data);
      return response.data;
    } catch (error) {
      console.error('Failed to create order:', error);
      throw error;
    }
  },

  // Get user's orders
  async getUserOrders(): Promise<Order[]> {
    try {
      const response = await apiClient.get('/orders');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      throw error;
    }
  },

  // Get single order
  async getOrder(orderId: string): Promise<Order> {
    try {
      const response = await apiClient.get(`/orders/${orderId}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch order ${orderId}:`, error);
      throw error;
    }
  },

  // Cancel order
  async cancelOrder(orderId: string): Promise<void> {
    try {
      await apiClient.post(`/orders/${orderId}/cancel`);
    } catch (error) {
      console.error('Failed to cancel order:', error);
      throw error;
    }
  },

  // Track order
  async trackOrder(orderId: string): Promise<any> {
    try {
      const response = await apiClient.get(`/orders/${orderId}/tracking`);
      return response.data;
    } catch (error) {
      console.error('Failed to track order:', error);
      throw error;
    }
  },
};

export default orderEndpoints;
```

### Step 5: Create Auth API Service

Create: `src/app/api/endpoints/auth.ts`

```tsx
import apiClient from '../client';
import { User, LoginDTO, SignupDTO } from '../../types/auth';

interface AuthResponse {
  token: string;
  user: User;
}

export const authEndpoints = {
  // Login user
  async login(credentials: LoginDTO): Promise<AuthResponse> {
    try {
      const response = await apiClient.post('/auth/login', credentials);
      const { token, user } = response.data;
      
      // Store token
      localStorage.setItem('authToken', token);
      
      return { token, user };
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },

  // Sign up new user
  async signup(data: SignupDTO): Promise<AuthResponse> {
    try {
      const response = await apiClient.post('/auth/signup', data);
      const { token, user } = response.data;
      
      localStorage.setItem('authToken', token);
      
      return { token, user };
    } catch (error) {
      console.error('Signup failed:', error);
      throw error;
    }
  },

  // Logout user
  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      localStorage.removeItem('authToken');
    }
  },

  // Refresh token
  async refreshToken(): Promise<string> {
    try {
      const response = await apiClient.post('/auth/refresh');
      const { token } = response.data;
      
      localStorage.setItem('authToken', token);
      
      return token;
    } catch (error) {
      console.error('Token refresh failed:', error);
      throw error;
    }
  },

  // Get current user
  async getCurrentUser(): Promise<User> {
    try {
      const response = await apiClient.get('/auth/me');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch current user:', error);
      throw error;
    }
  },
};

export default authEndpoints;
```

---

## Update Context to Use Real API

### Example: Updating CartContext

**Before (Mock)**:
```tsx
export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const addItem = (product: Product) => {
    setItems([...items, { product, quantity: 1 }]);
  };
  // ... rest of context
};
```

**After (API Integration)**:
```tsx
import cartEndpoints from '../api/endpoints/cart';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch cart on component mount
  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setLoading(true);
      const cartItems = await cartEndpoints.getCart();
      setItems(cartItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (product: Product, quantity: number = 1) => {
    try {
      const newItem = await cartEndpoints.addToCart(product.id, quantity);
      setItems([...items, newItem]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add item');
      throw err;
    }
  };

  const updateQuantity = async (cartItemId: number, quantity: number) => {
    try {
      const updatedItem = await cartEndpoints.updateCartItem(cartItemId, quantity);
      setItems(items.map(item => item.id === cartItemId ? updatedItem : item));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update quantity');
      throw err;
    }
  };

  // ... rest of context
};
```

---

## Environment Configuration

Create `.env.local` for development:

```env
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_API_TIMEOUT=10000
REACT_APP_ENABLE_MOCK_API=false
```

Create `.env.production` for production:

```env
REACT_APP_API_URL=https://api.yourdomain.com/api
REACT_APP_API_TIMEOUT=10000
REACT_APP_ENABLE_MOCK_API=false
```

---

## Error Handling Strategy

```tsx
interface ApiError {
  code: string;
  message: string;
  status: number;
  details?: Record<string, any>;
}

const handleApiError = (error: any): ApiError => {
  if (error.response) {
    // Server responded with error
    return {
      code: error.response.data.code || 'UNKNOWN_ERROR',
      message: error.response.data.message || 'Something went wrong',
      status: error.response.status,
      details: error.response.data.details,
    };
  } else if (error.request) {
    // Request made but no response
    return {
      code: 'NETWORK_ERROR',
      message: 'No response from server',
      status: 0,
    };
  } else {
    // Error setting up request
    return {
      code: 'REQUEST_ERROR',
      message: error.message,
      status: 0,
    };
  }
};
```

---

## Fallback Strategy (Hybrid Mode)

Support both mock and real APIs:

```tsx
const USE_MOCK_API = process.env.REACT_APP_ENABLE_MOCK_API === 'true';

const fetchProducts = async (filters?: ProductFilters) => {
  try {
    if (USE_MOCK_API) {
      return mockProductService.getProducts(filters);
    }
    return productEndpoints.getProducts(filters);
  } catch (error) {
    console.warn('API error, falling back to mock:', error);
    return mockProductService.getProducts(filters);
  }
};
```

---

## Testing with Real API

### Using Jest + Mock Server

```tsx
import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  rest.get('http://localhost:3001/api/products', (req, res, ctx) => {
    return res(ctx.json([{ id: 1, name: 'Test Product' }]));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test('fetches products', async () => {
  const products = await productEndpoints.getProducts();
  expect(products).toHaveLength(1);
});
```

---

## Performance Optimization

### Caching Strategy

```tsx
import { useQuery } from '@tanstack/react-query';

export const useProducts = (filters?: ProductFilters) => {
  return useQuery(
    ['products', filters],
    () => productEndpoints.getProducts(filters),
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      retry: 3,
    }
  );
};
```

---

## Backend Requirements

### Expected API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List all products |
| GET | `/api/products/:id` | Get product details |
| GET | `/api/products/search` | Search products |
| GET | `/api/categories` | Get categories |
| POST | `/api/cart` | Get user's cart |
| POST | `/api/cart/items` | Add to cart |
| PATCH | `/api/cart/items/:id` | Update quantity |
| DELETE | `/api/cart/items/:id` | Remove from cart |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/signup` | User registration |
| POST | `/api/orders` | Create order |
| GET | `/api/orders` | Get user orders |

---

## Deployment Notes

### Production Checklist

- [ ] Set `REACT_APP_ENABLE_MOCK_API=false`
- [ ] Configure correct `REACT_APP_API_URL`
- [ ] Enable CORS on backend
- [ ] Set up authentication tokens
- [ ] Configure SSL/TLS
- [ ] Set up monitoring/logging
- [ ] Configure rate limiting
- [ ] Set up CDN for assets

---

## Support & Troubleshooting

### Common Issues

**Issue**: CORS errors  
**Solution**: Backend should include proper CORS headers

**Issue**: 401 Unauthorized  
**Solution**: Check token storage and refresh logic

**Issue**: Slow API responses  
**Solution**: Implement caching and pagination

---

## References

- [Axios Documentation](https://axios-http.com/)
- [React Query](https://tanstack.com/query/latest)
- [REST API Best Practices](https://restfulapi.net/)
- [Authentication Patterns](https://auth0.com/docs)

