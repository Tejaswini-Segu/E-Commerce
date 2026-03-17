# API & Test Guide

## Application Architecture

This is a **frontend-only ecommerce application** with no backend API. Data is managed locally using:
- Mock data (hardcoded in TypeScript)
- React Context API for state management
- Local storage for persistence

---

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests with UI dashboard:
```bash
npm run test:ui
```

### Run tests with coverage report:
```bash
npm run test:coverage
```

### Run in watch mode:
```bash
npm test -- --watch
```

---

## Test Files Created

### 1. **products.test.ts** - 10 tests
Tests product data integrity:
- ✅ Products array exists
- ✅ Correct number of products (16)
- ✅ Required fields validation
- ✅ Valid price ranges
- ✅ Valid ratings (0-5)
- ✅ Category validation
- ✅ Unique product IDs
- ✅ Local image paths
- ✅ Category filtering
- ✅ Featured products with tags

### 2. **users.test.ts** - 7 tests
Tests user data structure:
- ✅ Mock users array defined
- ✅ Required user fields
- ✅ Valid email format
- ✅ At least one address per user
- ✅ Valid user preferences
- ✅ Address field validation

### 3. **api.test.ts** - 15 tests
Simulates API operations:
- ✅ Get all products
- ✅ Get product by ID
- ✅ Filter by category
- ✅ Search by name
- ✅ Filter by price range
- ✅ Filter by rating
- ✅ Get featured products
- ✅ Get in-stock products
- ✅ Calculate discounts
- ✅ Category management
- ✅ Data validation
- ✅ Image path validation
- ✅ Product descriptions

---

## API/Data Functions Available

### Products API
```typescript
// Get all products
const allProducts = products;

// Get product by ID
const product = products.find(p => p.id === 1);

// Filter by category
const electronics = products.filter(p => p.category === 'Electronics');

// Search products
const results = products.filter(p => 
  p.name.toLowerCase().includes('headphones')
);

// Filter by price
const affordable = products.filter(p => p.price < 100);

// Get featured products
const featured = products.filter(p => 
  p.tags?.includes('Best Seller') || p.tags?.includes('Trending')
);

// Get in-stock products
const available = products.filter(p => p.inStock);
```

### Users API
```typescript
// Get all users
const users = mockUsers;

// Get user by ID
const user = mockUsers.find(u => u.id === 1);

// Validate email
const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
```

### Context APIs (React)
```typescript
// Cart Context
const { cart, addToCart, removeFromCart, updateQuantity, getCartCount, getTotalPrice } = useCart();

// Auth Context  
const { user, login, logout } = useAuth();
```

---

## Features to Test Manually

### 1. Product Browsing
- [ ] View all products on home page
- [ ] Filter products by category
- [ ] Search for products
- [ ] View product details
- [ ] See product ratings and reviews
- [ ] Check discount badges

### 2. Shopping Cart
- [ ] Add products to cart
- [ ] Remove products from cart
- [ ] Update quantity
- [ ] See cart count in header
- [ ] View cart items

### 3. Authentication
- [ ] Sign up with valid email
- [ ] Login with credentials
- [ ] Logout functionality
- [ ] Form validation

### 4. Checkout
- [ ] Enter shipping address
- [ ] Select payment method
- [ ] View order summary
- [ ] Place order

### 5. Image Display
- [ ] All product images load correctly
- [ ] Logo displays in header
- [ ] Banner image on home page
- [ ] Fallback for missing images

---

## Test Results Summary

```
Test Files  3 passed (3)
     Tests  32 passed (32)
```

### Test Coverage:
- ✅ Products: 10 tests (100% passing)
- ✅ Users: 7 tests (100% passing)  
- ✅ API Operations: 15 tests (100% passing)

---

## Current Product Data

16 products available in categories:
- **Electronics** (5): Headphones, Smart Watch, Charger, Keyboard, Speaker
- **Fashion** (3): Leather Bag, T-Shirt, Backpack
- **Sports** (3): Running Shoes, Yoga Mat, Water Bottle
- **Home & Living** (3): Coffee Mugs, Desk Lamp, Oil Diffuser
- **Beauty** (1): Skincare Set
- **Books** (1): Novel Collection

---

## Important Endpoints/Data Files

- `/src/app/data/products.ts` - All product data
- `/src/app/data/users.ts` - User mock data
- `/src/app/data/orders.ts` - Order types and mock functions
- `/src/app/contexts/CartContext.tsx` - Cart state management
- `/src/app/contexts/AuthContext.tsx` - Auth state management

---

## Next Steps (Optional Enhancements)

1. **Backend API**: Connect to real Node.js/Express API
2. **Database**: Add MongoDB/PostgreSQL integration
3. **Authentication**: Implement JWT tokens
4. **Payment**: Integrate Stripe/PayPal
5. **Component Tests**: Add React component unit tests
6. **E2E Tests**: Add Playwright/Cypress for full flow testing

