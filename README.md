# Square Marketplace Demo

A proof-of-concept interactive web demo for Square, a curated invite-only marketplace for entrepreneurs. This demo simulates the complete marketplace experience with mock data and includes airdrop eligibility tracking for beta test participants.

## 🚀 Features

### Customer Features
- **Product Browsing**: Browse products across multiple categories with filtering and sorting
- **Shopping Cart**: Add/remove items, update quantities, view cart summary
- **Checkout Flow**: Complete simulated checkout with Paystack and Crypto payment options
- **Special Sections**: 
  - Featured Products
  - Promotions and Deals
  - Top Sellers
  - Originals (verified authentic products)
- **Airdrop Tracking**: Earn SQT tokens for interactions (view, add to cart, complete orders)

### Seller Features
- **Invite-Based Authentication**: Join as a seller with invite codes
- **Seller Dashboard**: View analytics, sales data, and business metrics
- **Product Management**: Manage product listings (UI ready)
- **Order Management**: View and track orders
- **Analytics**: Sales charts, top products, recent orders

### Technical Features
- **Modern UI**: Colorful, interactive design inspired by Jumia and Amazon
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **TypeScript**: Full type safety throughout the application
- **Context Management**: React Context for state management
- **Mock Data**: Comprehensive mock data for realistic demo experience

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Heroicons
- **State Management**: React Context API
- **Animations**: Framer Motion (ready for implementation)

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd square-demo
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 Demo Credentials

### Seller Invite Codes
- `TECH2023` - TechStore Nigeria
- `FASHION2023` - Fashion Hub  
- `HOME2023` - Home Plus
- `DEMO2024` - Demo Account
- `BETA2024` - Beta Test Account

### Customer Login
- Any email/password combination works for demo purposes

## 📱 Pages & Features

### Customer Pages
- **Home** (`/`) - Landing page with hero, categories, featured products
- **Products** (`/products`) - Product listing with filters and sorting
- **Cart** (`/cart`) - Shopping cart management
- **Checkout** (`/checkout`) - Payment and order completion
- **Login** (`/login`) - Authentication for customers and sellers

### Seller Pages
- **Dashboard** (`/seller/dashboard`) - Analytics and overview
- **Products** (`/seller/products`) - Product management (UI ready)
- **Orders** (`/seller/orders`) - Order management (UI ready)
- **Analytics** (`/seller/analytics`) - Detailed analytics (UI ready)
- **Settings** (`/seller/settings`) - Account settings (UI ready)

## 🎨 Design System

The application uses a comprehensive design system with:

- **Primary Colors**: Blue gradient (#0ea5e9 to #0284c7)
- **Secondary Colors**: Orange gradient (#f59e0b to #d97706)
- **Status Colors**: Success (green), Warning (yellow), Error (red)
- **Typography**: Inter font family
- **Components**: Reusable UI components with consistent styling
- **Animations**: Smooth transitions and hover effects

## 🔄 Airdrop System

The demo includes a complete airdrop eligibility tracking system:

- **Points System**:
  - View Product: 10 points
  - Add to Cart: 25 points
  - Complete Order: 100 points
  - Leave Review: 50 points

- **Token Rewards**: 10 SQT tokens per point
- **Eligibility**: Users become eligible after any interaction
- **Tracking**: All interactions are stored in localStorage

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── cart/              # Cart page
│   ├── checkout/          # Checkout page
│   ├── login/             # Authentication
│   ├── products/          # Product listing
│   └── seller/            # Seller dashboard pages
├── components/            # Reusable UI components
│   ├── Header.tsx         # Main navigation
│   ├── Footer.tsx         # Site footer
│   ├── HeroSection.tsx    # Landing hero
│   └── ...                # Other components
├── contexts/              # React Context providers
│   ├── AuthContext.tsx    # Authentication state
│   ├── CartContext.tsx    # Shopping cart state
│   └── AirdropContext.tsx # Airdrop tracking
├── lib/                   # Utilities and data
│   ├── types.ts           # TypeScript type definitions
│   ├── mockData.ts        # Mock data for demo
│   └── utils.ts           # Utility functions
└── styles/
    └── globals.css        # Global styles and design system
```

## 🚀 Deployment

The application is ready for deployment on any platform that supports Next.js:

- **Vercel** (recommended)
- **Netlify**
- **AWS Amplify**
- **Railway**
- **Heroku**

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Beta Test Phase

This demo is designed for the Beta Test Phase where:

1. Users can interact with the complete marketplace experience
2. All transactions are simulated (no real money involved)
3. User interactions are tracked for airdrop eligibility
4. Participants will receive SQT tokens when the platform launches
5. Feedback can be collected to improve the final product

## 🔮 Future Enhancements

- Real backend integration
- Payment gateway integration (Paystack, crypto)
- Real-time notifications
- Advanced analytics
- Mobile app
- Multi-language support
- Advanced search and filtering
- Social features and reviews

## 📄 License

This project is a demo for Square marketplace. All rights reserved.

## 🤝 Contributing

This is a demo project. For production development, please contact the Square team.

---

**Note**: This is a demo version with simulated data. All transactions, payments, and interactions are for demonstration purposes only.