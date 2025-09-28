import { 
  Product, 
  Category, 
  Seller, 
  Order, 
  Analytics, 
  Promotion,
  AirdropEligibility,
  User
} from './types';

// Mock Categories
export const categories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    slug: 'electronics',
    description: 'Latest gadgets and electronic devices',
    image: '/images/categories/electronics.jpg',
    icon: '📱',
    productCount: 150,
    isActive: true,
    subcategories: [
      { id: '1-1', name: 'Smartphones', slug: 'smartphones', categoryId: '1', productCount: 45 },
      { id: '1-2', name: 'Laptops', slug: 'laptops', categoryId: '1', productCount: 30 },
      { id: '1-3', name: 'Accessories', slug: 'accessories', categoryId: '1', productCount: 75 },
    ],
  },
  {
    id: '2',
    name: 'Fashion',
    slug: 'fashion',
    description: 'Trendy clothing and accessories',
    image: '/images/categories/fashion.jpg',
    icon: '👗',
    productCount: 200,
    isActive: true,
    subcategories: [
      { id: '2-1', name: 'Men\'s Clothing', slug: 'mens-clothing', categoryId: '2', productCount: 80 },
      { id: '2-2', name: 'Women\'s Clothing', slug: 'womens-clothing', categoryId: '2', productCount: 90 },
      { id: '2-3', name: 'Shoes', slug: 'shoes', categoryId: '2', productCount: 30 },
    ],
  },
  {
    id: '3',
    name: 'Home & Garden',
    slug: 'home-garden',
    description: 'Everything for your home and garden',
    image: '/images/categories/home.jpg',
    icon: '🏠',
    productCount: 120,
    isActive: true,
    subcategories: [
      { id: '3-1', name: 'Furniture', slug: 'furniture', categoryId: '3', productCount: 50 },
      { id: '3-2', name: 'Decor', slug: 'decor', categoryId: '3', productCount: 40 },
      { id: '3-3', name: 'Garden', slug: 'garden', categoryId: '3', productCount: 30 },
    ],
  },
  {
    id: '4',
    name: 'Beauty & Health',
    slug: 'beauty-health',
    description: 'Beauty products and health essentials',
    image: '/images/categories/beauty.jpg',
    icon: '💄',
    productCount: 80,
    isActive: true,
    subcategories: [
      { id: '4-1', name: 'Skincare', slug: 'skincare', categoryId: '4', productCount: 35 },
      { id: '4-2', name: 'Makeup', slug: 'makeup', categoryId: '4', productCount: 25 },
      { id: '4-3', name: 'Health', slug: 'health', categoryId: '4', productCount: 20 },
    ],
  },
  {
    id: '5',
    name: 'Sports & Fitness',
    slug: 'sports-fitness',
    description: 'Sports equipment and fitness gear',
    image: '/images/categories/sports.jpg',
    icon: '⚽',
    productCount: 60,
    isActive: true,
    subcategories: [
      { id: '5-1', name: 'Fitness', slug: 'fitness', categoryId: '5', productCount: 30 },
      { id: '5-2', name: 'Outdoor', slug: 'outdoor', categoryId: '5', productCount: 20 },
      { id: '5-3', name: 'Team Sports', slug: 'team-sports', categoryId: '5', productCount: 10 },
    ],
  },
];

// Mock Sellers
export const sellers: Seller[] = [
  {
    id: '1',
    name: 'John Adebayo',
    email: 'john@techstore.ng',
    businessName: 'TechStore Nigeria',
    businessDescription: 'Your one-stop shop for quality electronics and gadgets',
    rating: 4.8,
    totalSales: 1250,
    totalProducts: 45,
    isVerified: true,
    joinDate: new Date('2023-01-15'),
    role: 'seller',
    isInvited: true,
    inviteCode: 'TECH2023',
    createdAt: new Date('2023-01-15'),
    lastActive: new Date(),
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah@fashionhub.ng',
    businessName: 'Fashion Hub',
    businessDescription: 'Trendy fashion for the modern Nigerian',
    rating: 4.6,
    totalSales: 890,
    totalProducts: 78,
    isVerified: true,
    joinDate: new Date('2023-03-20'),
    role: 'seller',
    isInvited: true,
    inviteCode: 'FASHION2023',
    createdAt: new Date('2023-03-20'),
    lastActive: new Date(),
  },
  {
    id: '3',
    name: 'Michael Okafor',
    email: 'michael@homeplus.ng',
    businessName: 'Home Plus',
    businessDescription: 'Quality home and garden essentials',
    rating: 4.7,
    totalSales: 650,
    totalProducts: 32,
    isVerified: true,
    joinDate: new Date('2023-02-10'),
    role: 'seller',
    isInvited: true,
    inviteCode: 'HOME2023',
    createdAt: new Date('2023-02-10'),
    lastActive: new Date(),
  },
];

// Mock Products
export const products: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256GB',
    description: 'The latest iPhone with advanced camera system and A17 Pro chip',
    price: 850000,
    originalPrice: 950000,
    images: [
      '/images/products/iphone-15-pro-max-1.jpg',
      '/images/products/iphone-15-pro-max-2.jpg',
      '/images/products/iphone-15-pro-max-3.jpg',
    ],
    category: 'Electronics',
    subcategory: 'Smartphones',
    brand: 'Apple',
    seller: {
      id: '1',
      name: 'John Adebayo',
      businessName: 'TechStore Nigeria',
      rating: 4.8,
      isVerified: true,
    },
    rating: 4.9,
    reviewCount: 127,
    stock: 15,
    isInStock: true,
    isFeatured: true,
    isOriginal: true,
    tags: ['smartphone', 'apple', 'premium', 'camera'],
    specifications: {
      'Storage': '256GB',
      'RAM': '8GB',
      'Display': '6.7" Super Retina XDR',
      'Camera': '48MP Main + 12MP Ultra Wide + 12MP Telephoto',
      'Battery': 'Up to 29 hours video playback',
    },
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20'),
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra 512GB',
    description: 'Premium Android smartphone with S Pen and advanced AI features',
    price: 780000,
    originalPrice: 850000,
    images: [
      '/images/products/galaxy-s24-ultra-1.jpg',
      '/images/products/galaxy-s24-ultra-2.jpg',
    ],
    category: 'Electronics',
    subcategory: 'Smartphones',
    brand: 'Samsung',
    seller: {
      id: '1',
      name: 'John Adebayo',
      businessName: 'TechStore Nigeria',
      rating: 4.8,
      isVerified: true,
    },
    rating: 4.7,
    reviewCount: 89,
    stock: 8,
    isInStock: true,
    isFeatured: true,
    isOriginal: true,
    tags: ['smartphone', 'samsung', 'android', 's-pen'],
    specifications: {
      'Storage': '512GB',
      'RAM': '12GB',
      'Display': '6.8" Dynamic AMOLED 2X',
      'Camera': '200MP Main + 50MP Periscope + 10MP Telephoto + 12MP Ultra Wide',
      'Battery': '5000mAh',
    },
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-18'),
  },
  {
    id: '3',
    name: 'MacBook Pro 14" M3 Pro',
    description: 'Powerful laptop for professionals with M3 Pro chip',
    price: 1200000,
    originalPrice: 1350000,
    images: [
      '/images/products/macbook-pro-14-1.jpg',
      '/images/products/macbook-pro-14-2.jpg',
    ],
    category: 'Electronics',
    subcategory: 'Laptops',
    brand: 'Apple',
    seller: {
      id: '1',
      name: 'John Adebayo',
      businessName: 'TechStore Nigeria',
      rating: 4.8,
      isVerified: true,
    },
    rating: 4.8,
    reviewCount: 45,
    stock: 5,
    isInStock: true,
    isFeatured: true,
    isOriginal: true,
    tags: ['laptop', 'macbook', 'professional', 'm3'],
    specifications: {
      'Processor': 'Apple M3 Pro',
      'Memory': '18GB Unified Memory',
      'Storage': '512GB SSD',
      'Display': '14.2" Liquid Retina XDR',
      'Graphics': '18-core GPU',
    },
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '4',
    name: 'Designer Summer Dress',
    description: 'Elegant summer dress perfect for any occasion',
    price: 25000,
    originalPrice: 35000,
    images: [
      '/images/products/summer-dress-1.jpg',
      '/images/products/summer-dress-2.jpg',
    ],
    category: 'Fashion',
    subcategory: 'Women\'s Clothing',
    brand: 'Fashion Hub',
    seller: {
      id: '2',
      name: 'Sarah Johnson',
      businessName: 'Fashion Hub',
      rating: 4.6,
      isVerified: true,
    },
    rating: 4.5,
    reviewCount: 23,
    stock: 12,
    isInStock: true,
    isFeatured: false,
    isOriginal: false,
    tags: ['dress', 'summer', 'elegant', 'casual'],
    specifications: {
      'Material': '100% Cotton',
      'Care': 'Machine Washable',
      'Sizes': 'XS, S, M, L, XL',
      'Color': 'Floral Print',
    },
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-19'),
  },
  {
    id: '5',
    name: 'Men\'s Casual Shirt',
    description: 'Comfortable cotton shirt for everyday wear',
    price: 15000,
    originalPrice: 20000,
    images: [
      '/images/products/mens-shirt-1.jpg',
      '/images/products/mens-shirt-2.jpg',
    ],
    category: 'Fashion',
    subcategory: 'Men\'s Clothing',
    brand: 'Fashion Hub',
    seller: {
      id: '2',
      name: 'Sarah Johnson',
      businessName: 'Fashion Hub',
      rating: 4.6,
      isVerified: true,
    },
    rating: 4.4,
    reviewCount: 18,
    stock: 25,
    isInStock: true,
    isFeatured: false,
    isOriginal: false,
    tags: ['shirt', 'men', 'casual', 'cotton'],
    specifications: {
      'Material': '100% Cotton',
      'Care': 'Machine Washable',
      'Sizes': 'S, M, L, XL, XXL',
      'Color': 'Navy Blue',
    },
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-16'),
  },
  {
    id: '6',
    name: 'Modern Coffee Table',
    description: 'Sleek and modern coffee table for your living room',
    price: 85000,
    originalPrice: 100000,
    images: [
      '/images/products/coffee-table-1.jpg',
      '/images/products/coffee-table-2.jpg',
    ],
    category: 'Home & Garden',
    subcategory: 'Furniture',
    brand: 'Home Plus',
    seller: {
      id: '3',
      name: 'Michael Okafor',
      businessName: 'Home Plus',
      rating: 4.7,
      isVerified: true,
    },
    rating: 4.6,
    reviewCount: 12,
    stock: 3,
    isInStock: true,
    isFeatured: true,
    isOriginal: false,
    tags: ['furniture', 'coffee-table', 'modern', 'wood'],
    specifications: {
      'Material': 'Solid Wood',
      'Dimensions': '120cm x 60cm x 45cm',
      'Weight': '25kg',
      'Assembly': 'Required',
    },
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-14'),
  },
];

// Mock Orders
export const orders: Order[] = [
  {
    id: '1',
    orderNumber: 'SQ-2024-001',
    customer: {
      id: 'customer-1',
      name: 'Adebayo Ojo',
      email: 'adebayo@email.com',
    },
    items: [
      {
        product: products[0],
        quantity: 1,
        price: 850000,
      },
    ],
    subtotal: 850000,
    shipping: 5000,
    tax: 85000,
    total: 905000,
    status: 'delivered',
    paymentMethod: 'paystack',
    paymentStatus: 'completed',
    shippingAddress: {
      id: 'addr-1',
      fullName: 'Adebayo Ojo',
      street: '123 Victoria Island',
      city: 'Lagos',
      state: 'Lagos',
      postalCode: '101241',
      country: 'Nigeria',
      phone: '+2348012345678',
      isDefault: true,
    },
    billingAddress: {
      id: 'addr-1',
      fullName: 'Adebayo Ojo',
      street: '123 Victoria Island',
      city: 'Lagos',
      state: 'Lagos',
      postalCode: '101241',
      country: 'Nigeria',
      phone: '+2348012345678',
      isDefault: true,
    },
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20'),
    estimatedDelivery: new Date('2024-01-22'),
    trackingNumber: 'TRK123456789',
  },
];

// Mock Analytics
export const analytics: Analytics = {
  totalSales: 2500000,
  totalOrders: 45,
  totalProducts: 6,
  totalCustomers: 32,
  monthlySales: 450000,
  monthlyOrders: 8,
  topSellingProducts: products.slice(0, 3),
  recentOrders: orders,
  salesChart: [
    { date: '2024-01-01', sales: 150000, orders: 3 },
    { date: '2024-01-02', sales: 200000, orders: 4 },
    { date: '2024-01-03', sales: 180000, orders: 2 },
    { date: '2024-01-04', sales: 250000, orders: 5 },
    { date: '2024-01-05', sales: 300000, orders: 6 },
  ],
  categoryBreakdown: [
    { category: 'Electronics', sales: 1500000, percentage: 60 },
    { category: 'Fashion', sales: 600000, percentage: 24 },
    { category: 'Home & Garden', sales: 400000, percentage: 16 },
  ],
};

// Mock Promotions
export const promotions: Promotion[] = [
  {
    id: '1',
    title: 'New Year Sale',
    description: 'Get up to 30% off on all electronics',
    type: 'percentage',
    value: 30,
    minOrderAmount: 50000,
    maxDiscount: 100000,
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-01-31'),
    isActive: true,
    applicableProducts: ['1', '2', '3'],
    applicableCategories: ['Electronics'],
    usageLimit: 1000,
    usedCount: 245,
  },
  {
    id: '2',
    title: 'Fashion Week Special',
    description: 'Buy 2 get 1 free on all fashion items',
    type: 'buy_x_get_y',
    value: 1,
    minOrderAmount: 30000,
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-01-30'),
    isActive: true,
    applicableProducts: ['4', '5'],
    applicableCategories: ['Fashion'],
    usageLimit: 500,
    usedCount: 89,
  },
];

// Mock Airdrop Eligibility
export const airdropEligibility: AirdropEligibility[] = [
  {
    userId: 'customer-1',
    interactions: [
      {
        type: 'view_product',
        productId: '1',
        points: 10,
        timestamp: new Date('2024-01-15'),
      },
      {
        type: 'add_to_cart',
        productId: '1',
        points: 25,
        timestamp: new Date('2024-01-15'),
      },
      {
        type: 'complete_order',
        orderId: '1',
        points: 100,
        timestamp: new Date('2024-01-15'),
      },
    ],
    totalPoints: 135,
    isEligible: true,
    estimatedReward: 1350, // 10 SQT per point
  },
];

// Mock Users
export const users: User[] = [
  {
    id: 'customer-1',
    name: 'Adebayo Ojo',
    email: 'adebayo@email.com',
    role: 'customer',
    isInvited: false,
    createdAt: new Date('2024-01-01'),
    lastActive: new Date(),
  },
  {
    id: 'customer-2',
    name: 'Fatima Ahmed',
    email: 'fatima@email.com',
    role: 'customer',
    isInvited: false,
    createdAt: new Date('2024-01-05'),
    lastActive: new Date(),
  },
];

// Helper functions
export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter(product => {
    const category = categories.find(cat => cat.id === categoryId);
    return category && product.category === category.name;
  });
}

export function getFeaturedProducts(): Product[] {
  return products.filter(product => product.isFeatured);
}

export function getOriginalProducts(): Product[] {
  return products.filter(product => product.isOriginal);
}

export function getTopSellers(): Seller[] {
  return sellers.sort((a, b) => b.totalSales - a.totalSales).slice(0, 5);
}

export function getActivePromotions(): Promotion[] {
  const now = new Date();
  return promotions.filter(promo => 
    promo.isActive && 
    promo.startDate <= now && 
    promo.endDate >= now
  );
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product =>
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.brand.toLowerCase().includes(lowercaseQuery) ||
    product.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
}
