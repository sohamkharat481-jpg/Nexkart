import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, User, ShippingAddress, OrderStatus } from '../types';
import { INITIAL_PRODUCTS } from '../data/initialProducts';

type ActivePage = 'home' | 'product' | 'cart' | 'checkout' | 'tracking' | 'auth' | 'admin';

interface AppContextType {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  selectedOrderId: string | null;
  setSelectedOrderId: (id: string | null) => void;
  
  // Auth state
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  login: (email: string, role: 'user' | 'admin') => void;
  logout: () => void;
  
  // Products state (stored in local storage to persist admin additions/edits)
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  
  // Cart state
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, size: string, color: string) => void;
  updateCartItemQty: (productId: string, size: string, color: string, qty: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  clearCart: () => void;
  
  // Try & Buy state
  tryAndBuyEnabled: boolean;
  setTryAndBuyEnabled: (enabled: boolean) => void;
  
  // Orders state
  orders: Order[];
  createOrder: (address: ShippingAddress, paymentMethod: 'UPI' | 'Credit Card' | 'Debit Card' | 'Net Banking' | 'Cash on Delivery') => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Page Routing & Selections
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  // Load state from localStorage on init
  const [currentUser, setCurrentUserState] = useState<User | null>(() => {
    const stored = localStorage.getItem('nexkart_user');
    return stored ? JSON.parse(stored) : null;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const stored = localStorage.getItem('nexkart_products');
    return stored ? JSON.parse(stored) : INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem('nexkart_cart');
    return stored ? JSON.parse(stored) : [];
  });

  const [tryAndBuyEnabled, setTryAndBuyEnabled] = useState<boolean>(() => {
    const stored = localStorage.getItem('nexkart_try_buy');
    return stored ? JSON.parse(stored) === 'true' : false;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const stored = localStorage.getItem('nexkart_orders');
    return stored ? JSON.parse(stored) : [];
  });

  // Sync to localStorage when states change
  useEffect(() => {
    localStorage.setItem('nexkart_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('nexkart_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('nexkart_try_buy', String(tryAndBuyEnabled));
  }, [tryAndBuyEnabled]);

  useEffect(() => {
    localStorage.setItem('nexkart_orders', JSON.stringify(orders));
  }, [orders]);

  // Handle order tracking progress simulation
  useEffect(() => {
    const activeOrders = orders.filter(o => o.status !== 'Delivered');
    if (activeOrders.length === 0) return;

    const interval = setInterval(() => {
      setOrders(prevOrders => {
        let updated = false;
        const newOrders = prevOrders.map(order => {
          if (order.status === 'Received') {
            updated = true;
            return { ...order, status: 'Packed' as const };
          } else if (order.status === 'Packed') {
            updated = true;
            return { ...order, status: 'Out for Delivery' as const };
          } else if (order.status === 'Out for Delivery') {
            updated = true;
            return { ...order, status: 'Delivered' as const };
          }
          return order;
        });
        if (updated) {
          return newOrders;
        }
        return prevOrders;
      });
    }, 25000); // Progress status every 25 seconds for nice real-time feedback

    return () => clearInterval(interval);
  }, [orders]);

  // Auth Operations
  const setCurrentUser = (user: User | null) => {
    setCurrentUserState(user);
    if (user) {
      localStorage.setItem('nexkart_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('nexkart_user');
    }
  };

  const login = (email: string, role: 'user' | 'admin') => {
    const mockUser: User = {
      uid: role === 'admin' ? 'admin-1' : 'user-1',
      email: email,
      name: role === 'admin' ? 'Admin Controller' : 'Street Culture Kid',
      role: role
    };
    setCurrentUser(mockUser);
  };

  const logout = () => {
    setCurrentUser(null);
    setActivePage('home');
  };

  // Product Operations (Admin Dashboard)
  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
  };

  const updateProduct = (product: Product) => {
    setProducts(prev => prev.map(p => p.id === product.id ? product : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    // Clear detail selection if deleted
    if (selectedProductId === id) {
      setSelectedProductId(null);
    }
  };

  // Cart Operations
  const addToCart = (product: Product, quantity: number, size: string, color: string) => {
    setCart(prev => {
      const existingIdx = prev.findIndex(
        item => item.product.id === product.id && 
                item.selectedSize === size && 
                item.selectedColor === color
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }

      return [...prev, { product, quantity, selectedSize: size, selectedColor: color }];
    });
  };

  const updateCartItemQty = (productId: string, size: string, color: string, qty: number) => {
    setCart(prev => {
      if (qty <= 0) {
        return prev.filter(
          item => !(item.product.id === productId && 
                    item.selectedSize === size && 
                    item.selectedColor === color)
        );
      }
      return prev.map(item => 
        (item.product.id === productId && 
         item.selectedSize === size && 
         item.selectedColor === color)
          ? { ...item, quantity: qty }
          : item
      );
    });
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setCart(prev => prev.filter(
      item => !(item.product.id === productId && 
                item.selectedSize === size && 
                item.selectedColor === color)
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Order Operations
  const createOrder = (address: ShippingAddress, paymentMethod: 'UPI' | 'Credit Card' | 'Debit Card' | 'Net Banking' | 'Cash on Delivery') => {
    const totalAmount = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    const newOrder: Order = {
      id: `NK-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cart],
      totalAmount: tryAndBuyEnabled ? totalAmount : totalAmount + 5, // $5 delivery or free with try&buy promo!
      address,
      paymentMethod,
      status: 'Received',
      createdAt: new Date().toISOString(),
      estimatedDeliveryTime: new Date(Date.now() + 25 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) // ETA 25 mins
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    setSelectedOrderId(newOrder.id);
    setActivePage('tracking');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  return (
    <AppContext.Provider value={{
      activePage,
      setActivePage,
      selectedProductId,
      setSelectedProductId,
      selectedOrderId,
      setSelectedOrderId,
      currentUser,
      setCurrentUser,
      login,
      logout,
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      cart,
      addToCart,
      updateCartItemQty,
      removeFromCart,
      clearCart,
      tryAndBuyEnabled,
      setTryAndBuyEnabled,
      orders,
      createOrder,
      updateOrderStatus
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
