export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  description: string;
  images: string[];
  specs: Record<string, string>;
  stock: number;
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
  avatar_url?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  trackingNumber?: string;
  shippingAddress: Address;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface Address {
  id?: string;
  user_id?: string;
  label: string;
  full_name?: string;
  phone?: string;
  street: string;
  city: string;
  state?: string;
  postal_code: string;
  country?: string;
  is_default?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  is_admin: boolean;
  full_name?: string;
  avatar_url?: string;
  wishlist: string[]; // List of product IDs
}

export interface ReviewResponse {
  id: string;
  review_id: string;
  admin_id: string;
  admin_name: string;
  response: string;
  created_at: string;
}
