export type UserRole = 'STUDENT' | 'STAFF' | 'CANTEEN_MANAGER' | 'COLLEGE_ADMIN';

export type CanteenType = 'MAIN' | 'HOSTEL' | 'CAFE' | 'JUICE' | 'SNACK' | 'OTHER';

export type FulfillmentType = 'READY_TO_SERVE' | 'QUICK' | 'MEDIUM' | 'BATCH';

export type SlotStatus = 'OPEN' | 'ALMOST_FULL' | 'CLOSED';

export type OrderType = 'IMMEDIATE' | 'SCHEDULED';

export type OrderStatus =
  | 'CREATED'
  | 'CONFIRMED'
  | 'QUEUED'
  | 'PREPARING'
  | 'READY'
  | 'PICKED_UP'
  | 'CANCELLED'
  | 'FAILED';

export type PaymentStatus =
  | 'PENDING'
  | 'PAID'
  | 'FAILED'
  | 'REFUNDED'
  | 'CASH_ON_PICKUP'
  | 'COUNTER_PAYMENT';

export type PaymentMethod =
  | 'ONLINE_UPI'
  | 'ONLINE_CARD'
  | 'COUNTER_CASH'
  | 'COUNTER_UPI';

export interface College {
  id: string;
  name: string;
  code: string;
  address: string;
  contactEmail: string;
}

export interface UserPersona {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  phone?: string;
  avatarUrl?: string;
  collegeId: string;
  studentIdNumber?: string;
  department?: string;
  canteenId?: string; // For staff & managers
  counterId?: string;
}

export interface Canteen {
  id: string;
  collegeId: string;
  name: string;
  type: CanteenType;
  description: string;
  imageUrl: string;
  locationDescription: string;
  isActive: boolean;
  openingTime: string;
  closingTime: string;
  slotIntervalMins: number;
  defaultSlotCapacity: number;
  distanceMeter?: number;
  currentCrowdLevel?: 'LOW' | 'MEDIUM' | 'HIGH' | 'VERY_HIGH';
}

export interface MenuCategory {
  id: string;
  canteenId: string;
  name: string;
  sortOrder: number;
  isActive: boolean;
}

export interface MenuItem {
  id: string;
  canteenId: string;
  categoryId: string;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
  isVegetarian: boolean;
  fulfillmentType: FulfillmentType;
  prepTimeMins: number;
  isAvailable: boolean;
  dailyAvailableQty: number;
  currentStockQty: number;
  categoryName?: string;
}

export interface InventoryItem {
  id: string;
  canteenId: string;
  name: string;
  unit: 'kg' | 'g' | 'L' | 'ml' | 'pcs' | 'packets';
  currentQuantity: number;
  minThreshold: number;
  costPerUnit: number;
  status: 'OPTIMAL' | 'LOW' | 'CRITICAL';
}

export interface RecipeIngredient {
  inventoryItemId: string;
  inventoryItemName: string;
  unit: string;
  quantityRequired: number;
}

export interface Recipe {
  id: string;
  menuItemId: string;
  instructions: string;
  ingredients: RecipeIngredient[];
}

export interface PickupSlot {
  id: string;
  canteenId: string;
  slotDate: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  maxCapacity: number;
  currentReserved: number;
  status: SlotStatus;
}

export interface OrderItem {
  id: string;
  orderId: string;
  menuItemId: string;
  itemName: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
  fulfillmentType: FulfillmentType;
}

export interface Order {
  id: string;
  orderNumber: string;
  studentId: string;
  studentName: string;
  canteenId: string;
  canteenName: string;
  counterId?: string;
  counterName?: string;
  pickupSlotId?: string;
  pickupSlotDisplay?: string;
  orderType: OrderType;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  totalAmount: number;
  tokenCode: string;
  qrCodeData: string;
  estimatedPickupTime: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export interface CartItem {
  menuItem: MenuItem;
  canteen: Canteen;
  quantity: number;
}

export interface CampusAnalytics {
  totalOrdersToday: number;
  activeOrdersCount: number;
  averagePrepTimeMins: number;
  fulfillmentRatePct: number;
  cancellationRatePct: number;
  totalRevenueToday: number;
  upiPaymentPct: number;
  cashPaymentPct: number;
  peakHourWindow: string;
  peakHourStatusMessage: string;
  hourlyDemand: Array<{ hour: string; count: number; capacity: number; level: string }>;
  canteenPerformance: Array<{
    canteenId: string;
    canteenName: string;
    orderCount: number;
    revenue: number;
    avgPrepMins: number;
    satisfactionRating: number;
  }>;
  lowStockItems: InventoryItem[];
}
