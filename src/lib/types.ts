export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'customer' | 'seller';
  isInvited: boolean;
  inviteCode?: string;
  createdAt: Date;
  lastActive: Date;
}

export interface Seller extends User {
  role: 'seller';
  businessName: string;
  businessDescription: string;
  businessLogo?: string;
  rating: number;
  totalSales: number;
  totalProducts: number;
  isVerified: boolean;
  joinDate: Date;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  subcategory?: string;
  brand: string;
  seller: {
    id: string;
    name: string;
    businessName: string;
    rating: number;
    isVerified: boolean;
  };
  rating: number;
  reviewCount: number;
  stock: number;
  isInStock: boolean;
  isFeatured: boolean;
  isOriginal: boolean;
  tags: string[];
  specifications: Record<string, string>;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  addedAt: Date;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: {
    id: string;
    name: string;
    email: string;
  };
  items: {
    product: Product;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: 'paystack' | 'crypto' | 'bank_transfer';
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  shippingAddress: Address;
  billingAddress: Address;
  createdAt: Date;
  updatedAt: Date;
  estimatedDelivery?: Date;
  trackingNumber?: string;
}

export interface Address {
  id: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  icon: string;
  subcategories: Subcategory[];
  productCount: number;
  isActive: boolean;
}

export interface Subcategory {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  productCount: number;
}

export interface Analytics {
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  monthlySales: number;
  monthlyOrders: number;
  topSellingProducts: Product[];
  recentOrders: Order[];
  salesChart: {
    date: string;
    sales: number;
    orders: number;
  }[];
  categoryBreakdown: {
    category: string;
    sales: number;
    percentage: number;
  }[];
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  type: 'percentage' | 'fixed' | 'buy_x_get_y';
  value: number;
  minOrderAmount?: number;
  maxDiscount?: number;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  applicableProducts: string[];
  applicableCategories: string[];
  usageLimit?: number;
  usedCount: number;
}

export interface AirdropEligibility {
  userId: string;
  interactions: {
    type: 'view_product' | 'add_to_cart' | 'complete_order' | 'leave_review';
    productId?: string;
    orderId?: string;
    points: number;
    timestamp: Date;
  }[];
  totalPoints: number;
  isEligible: boolean;
  estimatedReward: number; // in SQT tokens
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: Date;
  actionUrl?: string;
}
