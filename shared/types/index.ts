// ==============================
// TIPOS DE USUÁRIO E AUTENTICAÇÃO
// ==============================

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  cpf?: string;
  birthDate?: Date;
  role: Role;
  isActive: boolean;
  isEmailVerified: boolean;
  lastLogin?: Date;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserCreateInput {
  email: string;
  password: string;
  name: string;
  phone?: string;
  cpf?: string;
  birthDate?: Date;
}

export interface UserLoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: Omit<User, 'password'>;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface RefreshTokenInput {
  refreshToken: string;
}

// ==============================
// TIPOS DE PRODUTO E CATÁLOGO
// ==============================

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  price: number;
  comparePrice?: number;
  brand: string;
  model?: string;
  sku: string;
  barcode?: string;
  isActive: boolean;
  isFeatured: boolean;
  isDigital: boolean;
  stock: number;
  minStock: number;
  trackStock: boolean;
  weight?: number;
  length?: number;
  width?: number;
  height?: number;
  specifications?: Record<string, any>;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  createdAt: Date;
  updatedAt: Date;
  images: ProductImage[];
  categories: Category[];
  reviews: Review[];
}

export interface ProductImage {
  id: string;
  productId: string;
  url: string;
  alt?: string;
  isMain: boolean;
  sortOrder: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
  isActive: boolean;
  sortOrder: number;
  seoTitle?: string;
  seoDescription?: string;
  children?: Category[];
  parent?: Category;
}

export interface ProductCreateInput {
  name: string;
  description: string;
  shortDescription?: string;
  price: number;
  comparePrice?: number;
  brand: string;
  model?: string;
  sku: string;
  barcode?: string;
  isActive?: boolean;
  isFeatured?: boolean;
  isDigital?: boolean;
  stock?: number;
  minStock?: number;
  trackStock?: boolean;
  weight?: number;
  length?: number;
  width?: number;
  height?: number;
  specifications?: Record<string, any>;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  categoryIds: string[];
  images?: ProductImageInput[];
}

export interface ProductImageInput {
  url: string;
  alt?: string;
  isMain?: boolean;
  sortOrder?: number;
}

export interface ProductFilters {
  search?: string;
  categoryId?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  isActive?: boolean;
  isFeatured?: boolean;
  inStock?: boolean;
  sortBy?: 'name' | 'price' | 'createdAt' | 'stock';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

// ==============================
// TIPOS DE CARRINHO E PEDIDOS
// ==============================

export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  product: Product;
  createdAt: Date;
  updatedAt: Date;
}

export interface Cart {
  id: string;
  userId?: string;
  sessionId?: string;
  items: CartItem[];
  subtotal: number;
  itemCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface AddToCartInput {
  productId: string;
  quantity: number;
}

export interface UpdateCartItemInput {
  itemId: string;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  status: OrderStatus;
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  paymentId?: string;
  paidAt?: Date;
  shippingAddress: Address;
  billingAddress?: Address;
  shippingMethod?: string;
  trackingCode?: string;
  shippedAt?: Date;
  deliveredAt?: Date;
  estimatedDelivery?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  items: OrderItem[];
  payments: Payment[];
  user: User;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
  total: number;
  productName: string;
  productSku: string;
  productImage?: string;
  product: Product;
}

export interface OrderCreateInput {
  addressId: string;
  shippingMethod: string;
  paymentMethod: string;
  notes?: string;
  couponCode?: string;
}

export interface Address {
  id: string;
  userId: string;
  name: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
}

export interface AddressCreateInput {
  name: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault?: boolean;
}

// ==============================
// TIPOS DE PAGAMENTO
// ==============================

export interface Payment {
  id: string;
  orderId: string;
  amount: number;
  method: string;
  status: PaymentStatus;
  externalId?: string;
  paymentUrl?: string;
  qrCode?: string;
  qrCodeBase64?: string;
  installments?: number;
  fee?: number;
  netAmount?: number;
  expiresAt?: Date;
  paidAt?: Date;
  refundedAt?: Date;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentCreateInput {
  orderId: string;
  method: 'pix' | 'credit_card' | 'boleto';
  installments?: number;
  cardToken?: string; // Para cartão de crédito
}

export interface MercadoPagoResponse {
  id: string;
  status: string;
  status_detail: string;
  external_reference: string;
  point_of_interaction?: {
    transaction_data?: {
      qr_code?: string;
      qr_code_base64?: string;
      ticket_url?: string;
    };
  };
  date_created: string;
  date_approved?: string;
  money_release_date?: string;
  payment_method_id: string;
  payment_type_id: string;
  transaction_amount: number;
  transaction_details?: {
    net_received_amount?: number;
    total_paid_amount?: number;
    installment_amount?: number;
  };
}

// ==============================
// TIPOS DE REVIEW E AVALIAÇÃO
// ==============================

export interface Review {
  id: string;
  userId: string;
  productId: string;
  rating: number;
  title?: string;
  comment?: string;
  isVerified: boolean;
  isApproved: boolean;
  createdAt: Date;
  updatedAt: Date;
  user: User;
  product: Product;
}

export interface ReviewCreateInput {
  productId: string;
  rating: number;
  title?: string;
  comment?: string;
}

// ==============================
// TIPOS DE CUPOM E PROMOÇÃO
// ==============================

export interface Coupon {
  id: string;
  code: string;
  name: string;
  description?: string;
  type: CouponType;
  value: number;
  minOrderValue?: number;
  maxDiscount?: number;
  maxUses?: number;
  maxUsesPerUser?: number;
  currentUses: number;
  startsAt?: Date;
  expiresAt?: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CouponValidationResult {
  isValid: boolean;
  discount: number;
  message?: string;
  coupon?: Coupon;
}

// ==============================
// TIPOS DE API E RESPONSE
// ==============================

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface ApiError {
  message: string;
  code?: string;
  field?: string;
}

// ==============================
// ENUMS
// ==============================

export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  SUPPORT = 'SUPPORT'
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
  RETURNED = 'RETURNED'
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
  EXPIRED = 'EXPIRED'
}

export enum CouponType {
  PERCENTAGE = 'PERCENTAGE',
  FIXED_AMOUNT = 'FIXED_AMOUNT',
  FREE_SHIPPING = 'FREE_SHIPPING'
}

// ==============================
// TIPOS DE CONFIGURAÇÃO
// ==============================

export interface AppConfig {
  app: {
    name: string;
    version: string;
    port: number;
    environment: 'development' | 'staging' | 'production';
  };
  database: {
    url: string;
    ssl: boolean;
  };
  redis: {
    url: string;
    ttl: number;
  };
  jwt: {
    secret: string;
    refreshSecret: string;
    expiresIn: string;
    refreshExpiresIn: string;
  };
  email: {
    from: string;
    templates: {
      welcome: string;
      orderConfirmation: string;
      passwordReset: string;
    };
  };
  payment: {
    mercadoPago: {
      accessToken: string;
      webhookSecret: string;
    };
  };
  shipping: {
    correios: {
      username: string;
      password: string;
    };
  };
  storage: {
    provider: 'local' | 's3';
    bucket?: string;
    region?: string;
  };
}

// ==============================
// TIPOS DE MIDDLEWARE E HOOKS
// ==============================

export interface RequestUser {
  id: string;
  email: string;
  role: Role;
  iat: number;
  exp: number;
}

export interface AuthenticatedRequest {
  user: RequestUser;
}

export interface RateLimitConfig {
  windowMs: number;
  max: number;
  message: string;
  skipSuccessfulRequests?: boolean;
}

// ==============================
// TIPOS DE SHIPPING E LOGISTICS
// ==============================

export interface ShippingOption {
  carrier: string;
  service: string;
  price: number;
  estimatedDays: number;
  description: string;
}

export interface ShippingCalculationInput {
  zipCode: string;
  items: Array<{
    weight: number;
    length: number;
    width: number;
    height: number;
    quantity: number;
  }>;
}

export interface CorreiosResponse {
  codigo: string;
  valor: string;
  prazoEntrega: string;
  valorMaoPropria: string;
  valorAvisoRecebimento: string;
  valorDeclarado: string;
  entregaDomiciliar: string;
  entregaSabado: string;
  obsFim: string;
  erro: string;
}

// ==============================
// TIPOS DE ANALYTICS E REPORTS
// ==============================

export interface SalesMetrics {
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  conversionRate: number;
  period: string;
  previousPeriod?: {
    totalRevenue: number;
    totalOrders: number;
    averageOrderValue: number;
    conversionRate: number;
  };
}

export interface ProductMetrics {
  totalProducts: number;
  activeProducts: number;
  outOfStock: number;
  lowStock: number;
  topSellingProducts: Array<{
    product: Product;
    totalSold: number;
    revenue: number;
  }>;
}

export interface CustomerMetrics {
  totalCustomers: number;
  newCustomers: number;
  returningCustomers: number;
  customerLifetimeValue: number;
}

export interface DashboardData {
  sales: SalesMetrics;
  products: ProductMetrics;
  customers: CustomerMetrics;
  recentOrders: Order[];
  lowStockProducts: Product[];
}
