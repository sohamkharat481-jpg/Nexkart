export type CategoryType = 'Men' | 'Women' | 'Sneakers' | 'Accessories';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  category: CategoryType;
  brand: string;
  rating: number;
  reviewsCount: number;
  stock: number;
  sizes: string[];
  colors: string[];
  deliveryEtaMinutes: number;
  isTrending?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface ShippingAddress {
  name: string;
  phone: string;
  street: string;
  city: string;
  zipCode: string;
}

export interface SavedAddress extends ShippingAddress {
  id: string;
  isDefault?: boolean;
}

export type OrderStatus = 'Received' | 'Packed' | 'Out for Delivery' | 'Delivered';

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  address: ShippingAddress;
  paymentMethod: 'UPI' | 'Credit Card' | 'Debit Card' | 'Net Banking' | 'Cash on Delivery';
  status: OrderStatus;
  createdAt: string;
  estimatedDeliveryTime: string;
}

export interface User {
  uid: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export interface CategoryItem {
  name: string;
  label: string;
  count: number;
  image: string;
}
