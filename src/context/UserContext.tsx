import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, Order } from '../types.ts';

interface UserContextType {
  user: UserProfile | null;
  orders: Order[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  addOrder: (order: Order) => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  login: (email: string, name: string) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('user_profile');
    if (saved) return JSON.parse(saved);
    return null;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('user_orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('user_profile', JSON.stringify(user));
    } else {
      localStorage.removeItem('user_profile');
    }
  }, [user]);

  const login = (email: string, name: string) => {
    const isSuper = email === 'tigabkindsew@gmail.com';
    setUser({
      id: `user_${Date.now()}`,
      email,
      displayName: name,
      wishlist: [],
      orderHistory: [],
      role: isSuper ? 'superuser' : 'user'
    });
  };

  const logout = () => {
    setUser(null);
  };

  useEffect(() => {
    localStorage.setItem('user_orders', JSON.stringify(orders));
  }, [orders]);

  const toggleWishlist = (productId: string) => {
    setUser(prev => {
      if (!prev) return null;
      const wishlist = prev.wishlist.includes(productId)
        ? prev.wishlist.filter(id => id !== productId)
        : [...prev.wishlist, productId];
      return { ...prev, wishlist };
    });
  };

  const isInWishlist = (productId: string) => user?.wishlist.includes(productId) || false;

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    setUser(prev => {
      if (!prev) return null;
      return { ...prev, orderHistory: [order.id, ...prev.orderHistory] };
    });
  };

  const updateProfile = (profile: Partial<UserProfile>) => {
    setUser(prev => prev ? { ...prev, ...profile } : null);
  };

  return (
    <UserContext.Provider value={{ user, orders, toggleWishlist, isInWishlist, addOrder, updateProfile, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
