export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Women' | 'Men' | 'Accessories' | 'Home';
  images: string[];
  stock: number;
  featured?: boolean;
  rating: number;
  reviewsCount: number;
  reviews?: Review[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: Date;
  address: string;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  wishlist: string[]; // Product IDs
  orderHistory: string[]; // Order IDs
  role?: 'superuser' | 'user';
}
