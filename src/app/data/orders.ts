import { Product } from './products';
import { delay } from './users';

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentMethod = 'card' | 'upi' | 'cod';

export interface OrderItem {
  productId: number;
  productName: string;
  productImage: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Order {
  id: string;
  userId: number;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  shippingAddress: {
    fullName: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    zipCode: string;
  };
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string;
  trackingNumber?: string;
}

export const mockOrders: Order[] = [
  {
    id: 'ORD-2026-001',
    userId: 1,
    items: [
      {
        productId: 1,
        productName: 'Wireless Bluetooth Headphones',
        productImage: 'wireless headphones',
        quantity: 1,
        price: 79.99,
        total: 79.99,
      },
      {
        productId: 4,
        productName: 'Running Shoes - Pro Series',
        productImage: 'running shoes athletic',
        quantity: 2,
        price: 119.99,
        total: 239.98,
      },
    ],
    subtotal: 319.97,
    shipping: 0,
    tax: 31.99,
    total: 351.96,
    status: 'delivered',
    paymentMethod: 'card',
    shippingAddress: {
      fullName: 'John Doe',
      phone: '+1 (555) 123-4567',
      addressLine1: '123 Main Street',
      addressLine2: 'Apt 4B',
      city: 'San Francisco',
      state: 'California',
      zipCode: '94102',
    },
    createdAt: '2026-03-01T10:30:00Z',
    updatedAt: '2026-03-05T14:20:00Z',
    trackingNumber: 'TRK1234567890',
  },
  {
    id: 'ORD-2026-002',
    userId: 1,
    items: [
      {
        productId: 2,
        productName: 'Smart Watch Series 7',
        productImage: 'smart watch fitness',
        quantity: 1,
        price: 299.99,
        total: 299.99,
      },
    ],
    subtotal: 299.99,
    shipping: 0,
    tax: 29.99,
    total: 329.98,
    status: 'shipped',
    paymentMethod: 'upi',
    shippingAddress: {
      fullName: 'John Doe',
      phone: '+1 (555) 123-4567',
      addressLine1: '123 Main Street',
      addressLine2: 'Apt 4B',
      city: 'San Francisco',
      state: 'California',
      zipCode: '94102',
    },
    createdAt: '2026-03-10T15:45:00Z',
    updatedAt: '2026-03-12T09:00:00Z',
    estimatedDelivery: '2026-03-18T00:00:00Z',
    trackingNumber: 'TRK0987654321',
  },
  {
    id: 'ORD-2026-003',
    userId: 1,
    items: [
      {
        productId: 12,
        productName: 'Natural Skincare Set',
        productImage: 'skincare products natural',
        quantity: 1,
        price: 64.99,
        total: 64.99,
      },
    ],
    subtotal: 64.99,
    shipping: 9.99,
    tax: 6.49,
    total: 81.47,
    status: 'confirmed',
    paymentMethod: 'cod',
    shippingAddress: {
      fullName: 'John Doe',
      phone: '+1 (555) 123-4567',
      addressLine1: '123 Main Street',
      addressLine2: 'Apt 4B',
      city: 'San Francisco',
      state: 'California',
      zipCode: '94102',
    },
    createdAt: '2026-03-15T11:20:00Z',
    updatedAt: '2026-03-15T11:25:00Z',
    estimatedDelivery: '2026-03-20T00:00:00Z',
  },
];

// Mock order service
export const orderService = {
  createOrder: async (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'status'>): Promise<Order> => {
    await delay(1500); // Simulate network delay
    
    const newOrder: Order = {
      ...orderData,
      id: `ORD-2026-${String(mockOrders.length + 1).padStart(3, '0')}`,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      trackingNumber: orderData.paymentMethod !== 'cod' ? `TRK${Date.now()}` : undefined,
    };

    mockOrders.push(newOrder);
    return newOrder;
  },

  getOrdersByUser: async (userId: number): Promise<Order[]> => {
    await delay(800);
    return mockOrders.filter(order => order.userId === userId);
  },

  getOrderById: async (orderId: string): Promise<Order | null> => {
    await delay(600);
    return mockOrders.find(order => order.id === orderId) || null;
  },

  cancelOrder: async (orderId: string): Promise<Order> => {
    await delay(1000);
    const order = mockOrders.find(o => o.id === orderId);
    if (!order) {
      throw new Error('Order not found');
    }
    if (order.status === 'delivered' || order.status === 'cancelled') {
      throw new Error('Cannot cancel this order');
    }
    order.status = 'cancelled';
    order.updatedAt = new Date().toISOString();
    return order;
  },
};
