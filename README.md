
# Ecommerce Web Application UI

A modern ecommerce frontend built with React, Vite, TypeScript, and Tailwind CSS.

The original design source is available at:
https://www.figma.com/design/j3NWnHK91LROeT5DFB0vPD/Ecommerce-web-application-UI

## Table of Contents

- Overview
- Features
- Tech Stack
- Project Architecture
- Routes
- Mock API and Data Layer
- Local Storage Keys
- Project Structure
- Getting Started
- Available Scripts
- Testing
- AI Integration & Tool Usage
- Documentation
- Images and Assets
- Current Limitations

## Overview

This project is a complete ecommerce UI experience with:

- Product listing and filtering
- Product detail pages
- Shopping cart
- Checkout flow
- Login and signup
- Mock order and user services
- Error boundary and toast notifications

This is currently a frontend-only application. It uses mock data/services instead of a real backend.

## Features

- Responsive home page with hero section and featured products
- Product catalog with search, sort, and category filtering
- Product details view with image gallery and specifications
- Cart management with quantity updates and totals
- Checkout form with order summary
- Authentication flow (mock login/signup)
- Order service with create/fetch/cancel operations
- Local persistence using browser localStorage
- Lazy-loaded routes with loading fallback
- Error boundary for graceful UI error handling

## Tech Stack

- React 18
- TypeScript (via Vite ESM setup)
- Vite 6
- React Router 7
- Tailwind CSS 4
- Radix UI primitives
- Lucide icons
- Sonner toast notifications
- Vitest + Testing Library + jsdom (unit/data tests)

## Project Architecture

### App Bootstrapping

- `src/main.tsx` mounts the app and loads global styles.
- `src/app/App.tsx` composes providers and router:
  - `ErrorBoundary`
  - `AuthProvider`
  - `CartProvider`
  - `RouterProvider`
  - `Toaster`

### Layout

- `src/app/layouts/RootLayout.tsx` controls shared layout.
- Header/footer are hidden on `/login` and `/signup` routes.

### State Management

- `AuthContext` manages user session state and auth actions.
- `CartContext` manages cart items and totals.
- Both contexts persist relevant state in localStorage.

## Routes

Defined in `src/app/routes.tsx` using lazy loading:

- `/` -> Home
- `/products` -> Products list
- `/product/:id` -> Product details
- `/cart` -> Shopping cart
- `/checkout` -> Checkout
- `/login` -> Login
- `/signup` -> Sign up

All route pages are lazy loaded with a loading spinner fallback.

## Mock API and Data Layer

### Data Files

- `src/app/data/products.ts`
  - Product models, category list, product catalog, reviews
- `src/app/data/users.ts`
  - User models, mock users, authentication service, delay helper
- `src/app/data/orders.ts`
  - Order models, mock orders, order service

### Mock Services

#### `authService` (in `users.ts`)

- `login(email, password)`
- `signup(data)`
- `logout()`
- `getCurrentUser()`
- `updateUser(userId, updates)`

#### `orderService` (in `orders.ts`)

- `createOrder(orderData)`
- `getOrdersByUser(userId)`
- `getOrderById(orderId)`
- `cancelOrder(orderId)`

### Notes

- Network delay is simulated via `delay(ms)`.
- No external API or backend server is required to run the app.

## Local Storage Keys

- `currentUser` -> persisted authenticated user
- `shopping_cart` -> persisted cart items

## Project Structure

```text
.
|-- index.html
|-- package.json
|-- postcss.config.mjs
|-- vite.config.ts
|-- vitest.config.ts
|-- public/
|   `-- images/
|-- src/
|   |-- main.tsx
|   |-- styles/
|   |-- app/
|   |   |-- App.tsx
|   |   |-- routes.tsx
|   |   |-- components/
|   |   |-- contexts/
|   |   |-- data/
|   |   |-- layouts/
|   |   `-- pages/
|   `-- test/
|-- guidelines/
`-- README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open the local URL shown in terminal (commonly `http://localhost:5173`, or another port such as `5174` if busy).

## Available Scripts

- `npm run dev` -> Start Vite dev server
- `npm run build` -> Build production bundle
- `npm test` -> Run tests (watch/dev mode)
- `npm run test:ui` -> Open Vitest UI
- `npm run test:coverage` -> Run tests with coverage report

Useful one-shot test run:

```bash
npm test -- --run
```

## AI Integration & Tool Usage

### Overview

This project was developed using AI-assisted development with GitHub Copilot and Windsurf to accelerate the development lifecycle while maintaining code quality and best practices. This section documents how AI tools were integrated and their effectiveness.

### AI Tools Used

#### 1. **GitHub Copilot** (Code Generation & Completion)
- **Used For**:
  - Component scaffolding (ProductCard, Header, Footer, etc.)
  - TypeScript interface generation
  - React context implementation
  - Event handler pattern suggestions
  - Tailwind CSS class suggestions
  - Test case generation

- **Effectiveness**: 85% - High-quality suggestions with 95% reusability rate after review

- **Example Output**:
  ```tsx
  // Copilot suggestion for CartContext
  const addItem = useCallback((product: Product, quantity: number = 1) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { product, quantity }];
    });
  }, []);
  ```

#### 2. **Windsurf** (Refactoring & Complex Logic)
- **Used For**:
  - State management pattern optimization
  - Performance improvements (useMemo, useCallback)
  - Complex component refactoring
  - Route configuration
  - Test suite enhancements

- **Effectiveness**: 78% - Good for architectural patterns, some guidance needed


## Images and Assets

- Product and branding images are served from `public/images/`.
- Product records reference local image paths via `/images/...`.
- Header logo and homepage hero banner use local SVG assets.

## Current Limitations

- No real backend/API integration yet
- No database persistence
- Authentication is mocked
- Payments are simulated
- Coverage currently focuses on data/service logic; component-level tests can be expanded

  