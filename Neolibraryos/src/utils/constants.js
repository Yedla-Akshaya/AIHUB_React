// Application Identity Configuration
export const APP_CONFIG = {
  NAME: 'BookStore',
  VERSION: '1.0.0',
  DEFAULT_SHIPPING_COST: 0.00, // Free shipping baseline
  TAX_RATE: 0.08,             // 8% regional tax multiplier
};

// Application Routing Path Matrix
export const ROUTES = {
  HOME: '/',
  SHOP: '/shop',
  BOOK_DETAILS: '/book/:id',
  LOGIN: '/login',
  SIGNUP: '/signup',
  
  // Private Customer Access Paths
  CUSTOMER: {
    CART: '/customer/cart',
    CHECKOUT: '/customer/checkout',
    ORDERS: '/customer/orders',
    WISHLIST: '/customer/wishlist',
    PROFILE: '/customer/profile',
  },
  
  // Private Admin Management Paths
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    INVENTORY: '/admin/inventory',
    ADD_BOOK: '/admin/add-book',
    EDIT_BOOK: '/admin/edit-book/:id',
    MANAGE_ORDERS: '/admin/orders',
    USERS: '/admin/users',
    ANALYTICS: '/admin/analytics',
  }
};

// Core Database Table Schemes References
export const DB_TABLES = {
  BOOKS: 'books',
  ORDERS: 'orders',
  ORDER_ITEMS: 'order_items',
  CART_ITEMS: 'cart_items',
  PROFILES: 'profiles'
};

// Fulfillment System Status Pipeline Tiers
export const ORDER_STATUS = {
  PENDING: 'pending',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
};

// Storefront Inventory Categories Catalog Variations
export const BOOK_CATEGORIES = [
  'All',
  'Fiction',
  'Technology',
  'Science',
  'Biography',
  'History',
];

// Product Sorting Logic Key Variables
export const SORT_OPTIONS = {
  FEATURED: 'featured',
  PRICE_LOW: 'price-low',
  PRICE_HIGH: 'price-high',
  TITLE: 'title',
};

// LocalStorage Persistent Tokens Keys Mapping
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'bookstore_session_token',
  THEME_MODE: 'theme',
  CART_CACHE: 'bookstore_local_cart_state',
};