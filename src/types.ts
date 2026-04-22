export type Category = 'ALL' | 'APPETIZERS' | 'ENTRÉES' | 'CELLAR' | 'DESSERTS';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  rating: number;
  isSignature?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type OrderStatus = 'PENDING' | 'PREPARING' | 'COMPLETED' | 'CANCELLED';

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  tableNumber: string;
  timestamp: Date;
  customerName: string;
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  specialRequests: string;
  status: 'CONFIRMED' | 'PENDING' | 'CANCELLED';
}
