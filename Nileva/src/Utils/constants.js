/*
|--------------------------------------------------------------------------
| Application
|--------------------------------------------------------------------------
*/

export const APP = {

    NAME: "TradePulse",

    VERSION: "1.0.0",

    DEFAULT_LANGUAGE: "en",

    DEFAULT_CURRENCY: "KES",

    SUPPORT_EMAIL: "support@tradepulse.com"

};

/*
|--------------------------------------------------------------------------
| API
|--------------------------------------------------------------------------
*/

export const API = {

    BASE_URL: import.meta.env.VITE_API_BASE_URL,

    TIMEOUT: 30000

};

/*
|--------------------------------------------------------------------------
| User Roles
|--------------------------------------------------------------------------
*/

export const USER_ROLES = {

    ADMIN: "ADMIN",

    SUPER_ADMIN: "SUPER_ADMIN",

    PRODUCER: "PRODUCER",

    SUPPLIER: "SUPPLIER",

    DISTRIBUTOR: "DISTRIBUTOR",

    WHOLESALER: "WHOLESALER",

    RETAILER: "RETAILER",

    CUSTOMER: "CUSTOMER",

    COURIER: "COURIER"

};

/*
|--------------------------------------------------------------------------
| Permissions
|--------------------------------------------------------------------------
*/

export const PERMISSIONS = {

    VIEW_PRODUCTS: "VIEW_PRODUCTS",

    CREATE_PRODUCTS: "CREATE_PRODUCTS",

    EDIT_PRODUCTS: "EDIT_PRODUCTS",

    DELETE_PRODUCTS: "DELETE_PRODUCTS",

    MANAGE_USERS: "MANAGE_USERS",

    VIEW_REPORTS: "VIEW_REPORTS",

    MANAGE_ORDERS: "MANAGE_ORDERS",

    MANAGE_PAYMENTS: "MANAGE_PAYMENTS",

    MANAGE_INVENTORY: "MANAGE_INVENTORY"

};

/*
|--------------------------------------------------------------------------
| Product
|--------------------------------------------------------------------------
*/

export const PRODUCT_STATUS = {

    ACTIVE: "ACTIVE",

    INACTIVE: "INACTIVE",

    OUT_OF_STOCK: "OUT_OF_STOCK",

    LOW_STOCK: "LOW_STOCK",

    DISCONTINUED: "DISCONTINUED"

};

/*
|--------------------------------------------------------------------------
| Inventory
|--------------------------------------------------------------------------
*/

export const STOCK_LEVEL = {

    NORMAL: "NORMAL",

    LOW: "LOW",

    CRITICAL: "CRITICAL",

    OUT: "OUT"

};

/*
|--------------------------------------------------------------------------
| Orders
|--------------------------------------------------------------------------
*/

export const ORDER_STATUS = {

    PENDING: "PENDING",

    CONFIRMED: "CONFIRMED",

    PROCESSING: "PROCESSING",

    PACKED: "PACKED",

    SHIPPED: "SHIPPED",

    OUT_FOR_DELIVERY: "OUT_FOR_DELIVERY",

    DELIVERED: "DELIVERED",

    CANCELLED: "CANCELLED",

    RETURNED: "RETURNED"

};

/*
|--------------------------------------------------------------------------
| Payments
|--------------------------------------------------------------------------
*/

export const PAYMENT_STATUS = {

    PENDING: "PENDING",

    SUCCESS: "SUCCESS",

    FAILED: "FAILED",

    REFUNDED: "REFUNDED"

};

export const PAYMENT_METHODS = {

    MPESA: "MPESA",

    CARD: "CARD",

    CASH: "CASH",

    BANK_TRANSFER: "BANK_TRANSFER",

    WALLET: "WALLET"

};

/*
|--------------------------------------------------------------------------
| Notifications
|--------------------------------------------------------------------------
*/

export const NOTIFICATION_TYPES = {

    SUCCESS: "success",

    INFO: "info",

    WARNING: "warning",

    ERROR: "error"

};

export const NOTIFICATION_CATEGORY = {

    ORDER: "ORDER",

    PAYMENT: "PAYMENT",

    INVENTORY: "INVENTORY",

    PROMOTION: "PROMOTION",

    SYSTEM: "SYSTEM"

};

/*
|--------------------------------------------------------------------------
| Pagination
|--------------------------------------------------------------------------
*/

export const PAGINATION = {

    DEFAULT_PAGE: 1,

    DEFAULT_PAGE_SIZE: 20,

    MAX_PAGE_SIZE: 100

};

/*
|--------------------------------------------------------------------------
| Theme
|--------------------------------------------------------------------------
*/

export const THEME = {

    LIGHT: "light",

    DARK: "dark"

};

/*
|--------------------------------------------------------------------------
| Storage Keys
|--------------------------------------------------------------------------
*/

export const STORAGE_KEYS = {

    AUTH: "tradepulse_auth",

    CART: "tradepulse_cart",

    WISHLIST: "tradepulse_wishlist",

    NOTIFICATIONS: "tradepulse_notifications",

    THEME: "tradepulse_theme",

    LANGUAGE: "tradepulse_language"

};

/*
|--------------------------------------------------------------------------
| Routes
|--------------------------------------------------------------------------
*/

export const ROUTES = {

    HOME: "/",

    LOGIN: "/login",

    REGISTER: "/register",

    PRODUCTS: "/products",

    PRODUCT_DETAILS: "/products/:id",

    CART: "/cart",

    CHECKOUT: "/checkout",

    ORDERS: "/orders",

    PROFILE: "/profile",

    SETTINGS: "/settings",

    ADMIN: "/admin"

};