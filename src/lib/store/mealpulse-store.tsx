'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserPersona,
  Canteen,
  MenuCategory,
  MenuItem,
  InventoryItem,
  PickupSlot,
  Order,
  CartItem,
  CampusAnalytics,
  OrderStatus,
  PaymentMethod,
  OrderType,
} from '@/types/mealpulse';
import { validateSlotCapacity } from '@/lib/engine/capacity-engine';
import { PaymentGatewayService } from '@/lib/engine/payment-abstraction';
import { generateTokenCode } from '@/lib/utils';

// PRESET DEMO USERS FOR AUTHENTICATION
export const DEMO_USERS: Record<string, UserPersona & { passwordHash: string }> = {
  'student@ait.edu': {
    id: 'user-student-1',
    email: 'student@ait.edu',
    fullName: 'Arjun Mehta',
    role: 'STUDENT',
    collegeId: '11111111-1111-1111-1111-111111111111',
    studentIdNumber: '2023-CS-184',
    department: 'Computer Science',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    passwordHash: 'password123',
  },
  'manager@ait.edu': {
    id: 'user-manager-1',
    email: 'manager@ait.edu',
    fullName: 'Ramesh Kumar',
    role: 'CANTEEN_MANAGER',
    collegeId: '11111111-1111-1111-1111-111111111111',
    canteenId: 'canteen-main',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    passwordHash: 'password123',
  },
  'staff@ait.edu': {
    id: 'user-staff-1',
    email: 'staff@ait.edu',
    fullName: 'Priya Sharma',
    role: 'STAFF',
    collegeId: '11111111-1111-1111-1111-111111111111',
    canteenId: 'canteen-main',
    counterId: 'counter-1',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    passwordHash: 'password123',
  },
  'admin@ait.edu': {
    id: 'user-admin-1',
    email: 'admin@ait.edu',
    fullName: 'Dr. V. K. Sharma',
    role: 'COLLEGE_ADMIN',
    collegeId: '11111111-1111-1111-1111-111111111111',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    passwordHash: 'password123',
  },
};

// INITIAL SEED DATA
const INITIAL_CANTEENS: Canteen[] = [
  {
    id: 'canteen-main',
    collegeId: '11111111-1111-1111-1111-111111111111',
    name: 'Main Central Canteen',
    type: 'MAIN',
    description: 'Central dining hall serving North Indian Thalis, Hyderabadi Biryani, and South Indian Specials.',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80',
    locationDescription: 'Ground Floor, Student Activity Centre',
    isActive: true,
    openingTime: '07:30',
    closingTime: '22:00',
    slotIntervalMins: 15,
    defaultSlotCapacity: 40,
    distanceMeter: 150,
    currentCrowdLevel: 'HIGH',
  },
  {
    id: 'canteen-hostel',
    collegeId: '11111111-1111-1111-1111-111111111111',
    name: 'Hostel Block 3 Night Canteen',
    type: 'HOSTEL',
    description: 'Late-night cravings, hot parathas, egg rolls, and fresh filter coffee.',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop&q=80',
    locationDescription: 'Behind Boys Hostel Block 3',
    isActive: true,
    openingTime: '17:00',
    closingTime: '01:00',
    slotIntervalMins: 15,
    defaultSlotCapacity: 30,
    distanceMeter: 350,
    currentCrowdLevel: 'VERY_HIGH',
  },
  {
    id: 'canteen-cafe',
    collegeId: '11111111-1111-1111-1111-111111111111',
    name: 'Tech Block Espresso Bar',
    type: 'CAFE',
    description: 'Artisanal coffee, wood-fired panini sandwiches, pastas, and pastries.',
    imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80',
    locationDescription: 'Academic Block 2 Foyer',
    isActive: true,
    openingTime: '08:00',
    closingTime: '20:00',
    slotIntervalMins: 15,
    defaultSlotCapacity: 25,
    distanceMeter: 200,
    currentCrowdLevel: 'MEDIUM',
  },
  {
    id: 'canteen-juice',
    collegeId: '11111111-1111-1111-1111-111111111111',
    name: 'Fresh Juice & Shake Hub',
    type: 'JUICE',
    description: 'Cold-pressed juices, protein shakes, fruit bowls, and energy drinks.',
    imageUrl: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b7?w=600&auto=format&fit=crop&q=80',
    locationDescription: 'Sports Complex Gate',
    isActive: true,
    openingTime: '07:00',
    closingTime: '21:00',
    slotIntervalMins: 15,
    defaultSlotCapacity: 30,
    distanceMeter: 180,
    currentCrowdLevel: 'LOW',
  },
];

const INITIAL_CATEGORIES: MenuCategory[] = [
  { id: 'cat-dinner-specials', canteenId: 'canteen-main', name: 'Tonight Specials', sortOrder: 1, isActive: true },
  { id: 'cat-main-course', canteenId: 'canteen-main', name: 'Main Course & Meals', sortOrder: 2, isActive: true },
  { id: 'cat-snacks', canteenId: 'canteen-main', name: 'Quick Bites & Starters', sortOrder: 3, isActive: true },
  { id: 'cat-beverages', canteenId: 'canteen-main', name: 'Beverages & Soft Drinks', sortOrder: 4, isActive: true },
  { id: 'cat-hostel-rolls', canteenId: 'canteen-hostel', name: 'Hot Rolls & Parathas', sortOrder: 1, isActive: true },
  { id: 'cat-hostel-maggi', canteenId: 'canteen-hostel', name: 'Special Maggi', sortOrder: 2, isActive: true },
  { id: 'cat-cafe-coffee', canteenId: 'canteen-cafe', name: 'Specialty Coffee', sortOrder: 1, isActive: true },
  { id: 'cat-juice-shakes', canteenId: 'canteen-juice', name: 'Smoothies & Juices', sortOrder: 1, isActive: true },
];

const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'item-biryani',
    canteenId: 'canteen-main',
    categoryId: 'cat-dinner-specials',
    name: 'Special Chicken Dum Biryani',
    description: 'Aromatic basmati rice cooked with succulent chicken, spices, served with raita and mirchi ka salan.',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80',
    price: 160,
    isVegetarian: false,
    fulfillmentType: 'BATCH',
    prepTimeMins: 10,
    isAvailable: true,
    dailyAvailableQty: 80,
    currentStockQty: 24,
    categoryName: 'Tonight Specials',
  },
  {
    id: 'item-paneer-thali',
    canteenId: 'canteen-main',
    categoryId: 'cat-main-course',
    name: 'Paneer Butter Masala Thali',
    description: 'Rich paneer butter gravy, 3 butter rotis, dal tadka, jeera rice, salad, and gulab jamun.',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop&q=80',
    price: 140,
    isVegetarian: true,
    fulfillmentType: 'MEDIUM',
    prepTimeMins: 12,
    isAvailable: true,
    dailyAvailableQty: 60,
    currentStockQty: 18,
    categoryName: 'Main Course & Meals',
  },
  {
    id: 'item-masala-dosa',
    canteenId: 'canteen-main',
    categoryId: 'cat-snacks',
    name: 'Crispy Butter Masala Dosa',
    description: 'Golden fermented crepe filled with spiced potato mash, coconut chutney, and sambar.',
    imageUrl: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=80',
    price: 80,
    isVegetarian: true,
    fulfillmentType: 'MEDIUM',
    prepTimeMins: 8,
    isAvailable: true,
    dailyAvailableQty: 100,
    currentStockQty: 42,
    categoryName: 'Quick Bites & Starters',
  },
  {
    id: 'item-cold-coffee',
    canteenId: 'canteen-main',
    categoryId: 'cat-beverages',
    name: 'Classic Thick Cold Coffee',
    description: 'Chilled espresso blended with full-cream milk, vanilla ice cream, and chocolate syrup.',
    imageUrl: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=80',
    price: 60,
    isVegetarian: true,
    fulfillmentType: 'QUICK',
    prepTimeMins: 4,
    isAvailable: true,
    dailyAvailableQty: 150,
    currentStockQty: 85,
    categoryName: 'Beverages & Soft Drinks',
  },
  {
    id: 'item-water-bottle',
    canteenId: 'canteen-main',
    categoryId: 'cat-beverages',
    name: 'Packaged Mineral Water (1L)',
    description: 'Purified drinking water with added minerals.',
    imageUrl: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=80',
    price: 20,
    isVegetarian: true,
    fulfillmentType: 'READY_TO_SERVE',
    prepTimeMins: 1,
    isAvailable: true,
    dailyAvailableQty: 200,
    currentStockQty: 140,
    categoryName: 'Beverages & Soft Drinks',
  },
  {
    id: 'item-egg-roll',
    canteenId: 'canteen-hostel',
    categoryId: 'cat-hostel-rolls',
    name: 'Double Egg Cheese Kathi Roll',
    description: 'Flaky paratha layered with 2 eggs, melted cheddar, onions, and spicy green chutney.',
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500&auto=format&fit=crop&q=80',
    price: 90,
    isVegetarian: false,
    fulfillmentType: 'QUICK',
    prepTimeMins: 6,
    isAvailable: true,
    dailyAvailableQty: 90,
    currentStockQty: 30,
    categoryName: 'Hot Rolls & Parathas',
  },
  {
    id: 'item-cheese-maggi',
    canteenId: 'canteen-hostel',
    categoryId: 'cat-hostel-maggi',
    name: 'Butter Cheese Masala Maggi',
    description: 'Signature hostel style Maggi noodles loaded with butter, vegetables, and grated cheese.',
    imageUrl: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=500&auto=format&fit=crop&q=80',
    price: 70,
    isVegetarian: true,
    fulfillmentType: 'QUICK',
    prepTimeMins: 5,
    isAvailable: true,
    dailyAvailableQty: 120,
    currentStockQty: 50,
    categoryName: 'Special Maggi',
  },
  {
    id: 'item-mango-shake',
    canteenId: 'canteen-juice',
    categoryId: 'cat-juice-shakes',
    name: 'Alphonso Mango Thick Shake',
    description: 'Fresh mango pulp blended with chilled milk and topped with dry fruits.',
    imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80',
    price: 80,
    isVegetarian: true,
    fulfillmentType: 'QUICK',
    prepTimeMins: 4,
    isAvailable: true,
    dailyAvailableQty: 80,
    currentStockQty: 35,
    categoryName: 'Smoothies & Juices',
  },
];

const INITIAL_SLOTS: PickupSlot[] = [
  { id: 'slot-1', canteenId: 'canteen-main', slotDate: '2026-08-16', startTime: '19:00', endTime: '19:15', maxCapacity: 40, currentReserved: 32, status: 'OPEN' },
  { id: 'slot-2', canteenId: 'canteen-main', slotDate: '2026-08-16', startTime: '19:15', endTime: '19:30', maxCapacity: 40, currentReserved: 38, status: 'ALMOST_FULL' },
  { id: 'slot-3', canteenId: 'canteen-main', slotDate: '2026-08-16', startTime: '19:30', endTime: '19:45', maxCapacity: 40, currentReserved: 40, status: 'CLOSED' },
  { id: 'slot-4', canteenId: 'canteen-main', slotDate: '2026-08-16', startTime: '19:45', endTime: '20:00', maxCapacity: 40, currentReserved: 24, status: 'OPEN' },
  { id: 'slot-5', canteenId: 'canteen-main', slotDate: '2026-08-16', startTime: '20:00', endTime: '20:15', maxCapacity: 40, currentReserved: 12, status: 'OPEN' },
  { id: 'slot-6', canteenId: 'canteen-hostel', slotDate: '2026-08-16', startTime: '19:15', endTime: '19:30', maxCapacity: 30, currentReserved: 28, status: 'ALMOST_FULL' },
  { id: 'slot-7', canteenId: 'canteen-hostel', slotDate: '2026-08-16', startTime: '19:30', endTime: '19:45', maxCapacity: 30, currentReserved: 14, status: 'OPEN' },
  { id: 'slot-8', canteenId: 'canteen-hostel', slotDate: '2026-08-16', startTime: '19:45', endTime: '20:00', maxCapacity: 30, currentReserved: 8, status: 'OPEN' },
  { id: 'slot-9', canteenId: 'canteen-cafe', slotDate: '2026-08-16', startTime: '19:00', endTime: '19:15', maxCapacity: 25, currentReserved: 10, status: 'OPEN' },
  { id: 'slot-10', canteenId: 'canteen-cafe', slotDate: '2026-08-16', startTime: '19:15', endTime: '19:30', maxCapacity: 25, currentReserved: 23, status: 'ALMOST_FULL' },
  { id: 'slot-11', canteenId: 'canteen-cafe', slotDate: '2026-08-16', startTime: '19:30', endTime: '19:45', maxCapacity: 25, currentReserved: 12, status: 'OPEN' },
  { id: 'slot-12', canteenId: 'canteen-juice', slotDate: '2026-08-16', startTime: '19:00', endTime: '19:15', maxCapacity: 30, currentReserved: 8, status: 'OPEN' },
  { id: 'slot-13', canteenId: 'canteen-juice', slotDate: '2026-08-16', startTime: '19:15', endTime: '19:30', maxCapacity: 30, currentReserved: 18, status: 'OPEN' },
  { id: 'slot-14', canteenId: 'canteen-juice', slotDate: '2026-08-16', startTime: '19:30', endTime: '19:45', maxCapacity: 30, currentReserved: 5, status: 'OPEN' },
];

const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 'inv-rice', canteenId: 'canteen-main', name: 'Basmati Rice', unit: 'kg', currentQuantity: 42.5, minThreshold: 15.0, costPerUnit: 80, status: 'OPTIMAL' },
  { id: 'inv-chicken', canteenId: 'canteen-main', name: 'Fresh Chicken', unit: 'kg', currentQuantity: 18.0, minThreshold: 10.0, costPerUnit: 220, status: 'OPTIMAL' },
  { id: 'inv-paneer', canteenId: 'canteen-main', name: 'Fresh Cottage Cheese (Paneer)', unit: 'kg', currentQuantity: 4.2, minThreshold: 8.0, costPerUnit: 340, status: 'LOW' },
  { id: 'inv-oil', canteenId: 'canteen-main', name: 'Refined Sunflower Oil', unit: 'L', currentQuantity: 12.0, minThreshold: 5.0, costPerUnit: 140, status: 'OPTIMAL' },
  { id: 'inv-milk', canteenId: 'canteen-main', name: 'Full Cream Milk', unit: 'L', currentQuantity: 6.5, minThreshold: 15.0, costPerUnit: 60, status: 'CRITICAL' },
  { id: 'inv-eggs', canteenId: 'canteen-hostel', name: 'Farm Fresh Eggs', unit: 'pcs', currentQuantity: 180, minThreshold: 50, costPerUnit: 7, status: 'OPTIMAL' },
];

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    orderNumber: 'MP-8921',
    studentId: 'user-student-1',
    studentName: 'Arjun Mehta',
    canteenId: 'canteen-main',
    canteenName: 'Main Central Canteen',
    counterId: 'counter-1',
    counterName: 'Counter 1 (Thali & Biryani)',
    pickupSlotId: 'slot-2',
    pickupSlotDisplay: '19:15 – 19:30',
    orderType: 'IMMEDIATE',
    status: 'PREPARING',
    paymentStatus: 'PAID',
    paymentMethod: 'ONLINE_UPI',
    totalAmount: 320,
    tokenCode: 'MP-412',
    qrCodeData: 'MEALPULSE:ORDER:ord-1001:TOKEN:MP-412',
    estimatedPickupTime: '2026-08-16T19:22:00.000Z',
    createdAt: '2026-08-16T19:08:00.000Z',
    updatedAt: '2026-08-16T19:10:00.000Z',
    items: [
      { id: 'oi-1', orderId: 'ord-1001', menuItemId: 'item-biryani', itemName: 'Special Chicken Dum Biryani', unitPrice: 160, quantity: 2, subtotal: 320, fulfillmentType: 'BATCH' },
    ]
  },
  {
    id: 'ord-1002',
    orderNumber: 'MP-8922',
    studentId: 'user-student-2',
    studentName: 'Sneha Patel',
    canteenId: 'canteen-main',
    canteenName: 'Main Central Canteen',
    counterId: 'counter-2',
    counterName: 'Counter 2 (Snacks)',
    pickupSlotId: 'slot-2',
    pickupSlotDisplay: '19:15 – 19:30',
    orderType: 'SCHEDULED',
    status: 'READY',
    paymentStatus: 'PAID',
    paymentMethod: 'ONLINE_UPI',
    totalAmount: 140,
    tokenCode: 'MP-413',
    qrCodeData: 'MEALPULSE:ORDER:ord-1002:TOKEN:MP-413',
    estimatedPickupTime: '2026-08-16T19:18:00.000Z',
    createdAt: '2026-08-16T19:00:00.000Z',
    updatedAt: '2026-08-16T19:14:00.000Z',
    items: [
      { id: 'oi-2', orderId: 'ord-1002', menuItemId: 'item-paneer-thali', itemName: 'Paneer Butter Masala Thali', unitPrice: 140, quantity: 1, subtotal: 140, fulfillmentType: 'MEDIUM' },
    ]
  },
  {
    id: 'ord-1003',
    orderNumber: 'MP-8923',
    studentId: 'user-student-3',
    studentName: 'Rohan Sharma',
    canteenId: 'canteen-main',
    canteenName: 'Main Central Canteen',
    counterId: 'counter-1',
    counterName: 'Counter 1 (Thali & Biryani)',
    pickupSlotId: 'slot-3',
    pickupSlotDisplay: '19:30 – 19:45',
    orderType: 'IMMEDIATE',
    status: 'QUEUED',
    paymentStatus: 'CASH_ON_PICKUP',
    paymentMethod: 'COUNTER_CASH',
    totalAmount: 160,
    tokenCode: 'MP-414',
    qrCodeData: 'MEALPULSE:ORDER:ord-1003:TOKEN:MP-414',
    estimatedPickupTime: '2026-08-16T19:35:00.000Z',
    createdAt: '2026-08-16T19:12:00.000Z',
    updatedAt: '2026-08-16T19:12:00.000Z',
    items: [
      { id: 'oi-3', orderId: 'ord-1003', menuItemId: 'item-biryani', itemName: 'Special Chicken Dum Biryani', unitPrice: 160, quantity: 1, subtotal: 160, fulfillmentType: 'BATCH' },
    ]
  }
];

const INITIAL_ANALYTICS: CampusAnalytics = {
  totalOrdersToday: 248,
  activeOrdersCount: 42,
  averagePrepTimeMins: 9.4,
  fulfillmentRatePct: 98.2,
  cancellationRatePct: 1.8,
  totalRevenueToday: 36450,
  upiPaymentPct: 78.5,
  cashPaymentPct: 21.5,
  peakHourWindow: '7:15 PM – 7:45 PM',
  peakHourStatusMessage: 'Peak congestion detected around Main Canteen dinner rush (240+ students). Slot throttling active.',
  hourlyDemand: [
    { hour: '12:00 PM', count: 45, capacity: 80, level: 'LOW' },
    { hour: '01:00 PM', count: 95, capacity: 100, level: 'HIGH' },
    { hour: '02:00 PM', count: 30, capacity: 80, level: 'LOW' },
    { hour: '05:00 PM', count: 25, capacity: 80, level: 'LOW' },
    { hour: '06:00 PM', count: 65, capacity: 100, level: 'MEDIUM' },
    { hour: '07:00 PM', count: 180, capacity: 160, level: 'HIGH' },
    { hour: '07:30 PM', count: 245, capacity: 160, level: 'VERY_HIGH' },
    { hour: '08:00 PM', count: 120, capacity: 140, level: 'MEDIUM' },
    { hour: '09:00 PM', count: 40, capacity: 80, level: 'LOW' },
  ],
  canteenPerformance: [
    { canteenId: 'canteen-main', canteenName: 'Main Central Canteen', orderCount: 142, revenue: 22400, avgPrepMins: 11.2, satisfactionRating: 4.8 },
    { canteenId: 'canteen-hostel', canteenName: 'Hostel Block 3 Night Canteen', orderCount: 58, revenue: 6200, avgPrepMins: 6.5, satisfactionRating: 4.7 },
    { canteenId: 'canteen-cafe', canteenName: 'Tech Block Espresso Bar', orderCount: 32, revenue: 5400, avgPrepMins: 7.0, satisfactionRating: 4.9 },
    { canteenId: 'canteen-juice', canteenName: 'Fresh Juice & Shake Hub', orderCount: 16, revenue: 2450, avgPrepMins: 4.2, satisfactionRating: 4.9 },
  ],
  lowStockItems: INITIAL_INVENTORY.filter(i => i.status !== 'OPTIMAL'),
};

interface MealPulseContextType {
  currentUser: UserPersona | null;
  login: (email: string, pass: string) => Promise<{ success: boolean; role?: string; message: string }>;
  logout: () => void;
  canteens: Canteen[];
  selectedCanteenId: string;
  setSelectedCanteenId: (id: string) => void;
  menuCategories: MenuCategory[];
  menuItems: MenuItem[];
  pickupSlots: PickupSlot[];
  inventory: InventoryItem[];
  orders: Order[];
  cart: CartItem[];
  addToCart: (item: MenuItem, canteen: Canteen) => void;
  removeFromCart: (menuItemId: string) => void;
  updateCartQuantity: (menuItemId: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  placeOrder: (
    canteenId: string,
    slotId: string,
    orderType: OrderType,
    paymentMethod: PaymentMethod
  ) => Promise<{ success: boolean; orderId?: string; message: string }>;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
  toggleMenuItemAvailability: (itemId: string) => void;
  updateInventoryStock: (itemId: string, newQty: number) => void;
  analytics: CampusAnalytics;
  activeStudentOrder: Order | null;
  verifyOrderPickup: (tokenOrQr: string) => { success: boolean; order?: Order; message: string };
}

const MealPulseContext = createContext<MealPulseContextType | undefined>(undefined);

export function MealPulseProvider({ children }: { children: React.ReactNode }) {
  // Default session initializes from localStorage if available, or defaults to Student for convenience
  const [currentUser, setCurrentUser] = useState<UserPersona | null>(null);
  const [canteens] = useState<Canteen[]>(INITIAL_CANTEENS);
  const [selectedCanteenId, setSelectedCanteenId] = useState<string>('canteen-main');
  const [menuCategories] = useState<MenuCategory[]>(INITIAL_CATEGORIES);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [pickupSlots, setPickupSlots] = useState<PickupSlot[]>(INITIAL_SLOTS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [analytics] = useState<CampusAnalytics>(INITIAL_ANALYTICS);

  // Restore authenticated user session from localStorage on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('mealpulse_user_session');
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      } else {
        // Default demo session: Student Arjun Mehta
        const defaultUser = DEMO_USERS['student@ait.edu'];
        setCurrentUser(defaultUser);
        localStorage.setItem('mealpulse_user_session', JSON.stringify(defaultUser));
      }
    } catch {
      setCurrentUser(DEMO_USERS['student@ait.edu']);
    }
  }, []);

  const login = async (email: string, pass: string): Promise<{ success: boolean; role?: string; message: string }> => {
    const cleanEmail = email.trim().toLowerCase();
    const userMatch = DEMO_USERS[cleanEmail];

    if (!userMatch) {
      return { success: false, message: 'Invalid credentials. User not found in campus database.' };
    }

    const persona: UserPersona = {
      id: userMatch.id,
      email: userMatch.email,
      fullName: userMatch.fullName,
      role: userMatch.role,
      collegeId: userMatch.collegeId,
      studentIdNumber: userMatch.studentIdNumber,
      department: userMatch.department,
      canteenId: userMatch.canteenId,
      counterId: userMatch.counterId,
      avatarUrl: userMatch.avatarUrl,
    };

    setCurrentUser(persona);
    localStorage.setItem('mealpulse_user_session', JSON.stringify(persona));
    return { success: true, role: persona.role, message: `Welcome back, ${persona.fullName}!` };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('mealpulse_user_session');
  };

  const addToCart = (menuItem: MenuItem, canteen: Canteen) => {
    setCart(prev => {
      const existing = prev.find(ci => ci.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map(ci =>
          ci.menuItem.id === menuItem.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { menuItem, canteen, quantity: 1 }];
    });
  };

  const removeFromCart = (menuItemId: string) => {
    setCart(prev => prev.filter(ci => ci.menuItem.id !== menuItemId));
  };

  const updateCartQuantity = (menuItemId: string, delta: number) => {
    setCart(prev =>
      prev
        .map(ci => {
          if (ci.menuItem.id === menuItemId) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);

  const placeOrder = async (
    canteenId: string,
    slotId: string,
    orderType: OrderType,
    paymentMethod: PaymentMethod
  ): Promise<{ success: boolean; orderId?: string; message: string }> => {
    if (!currentUser) return { success: false, message: 'Must be logged in to place orders.' };

    const slot = pickupSlots.find(s => s.id === slotId);
    if (!slot) return { success: false, message: 'Invalid pickup slot selected.' };

    const canteenCartItems = cart.filter(ci => ci.canteen.id === canteenId);
    if (canteenCartItems.length === 0) return { success: false, message: 'No items in cart for selected canteen.' };

    const capacityCheck = validateSlotCapacity(slot, canteenCartItems.reduce((acc, i) => acc + i.quantity, 0));
    if (!capacityCheck.allowed) return { success: false, message: capacityCheck.reason || 'Pickup slot capacity reached.' };

    const orderId = `ord-${Date.now().toString().slice(-6)}`;
    const totalAmt = canteenCartItems.reduce((sum, i) => sum + i.menuItem.price * i.quantity, 0);

    const payResult = await PaymentGatewayService.processPayment({
      orderId,
      amount: totalAmt,
      method: paymentMethod,
    });

    if (!payResult.success) return { success: false, message: payResult.message };

    const tokenCode = generateTokenCode();
    const canteenObj = canteens.find(c => c.id === canteenId);

    const newOrder: Order = {
      id: orderId,
      orderNumber: `MP-${Math.floor(1000 + Math.random() * 9000)}`,
      studentId: currentUser.id,
      studentName: currentUser.fullName,
      canteenId,
      canteenName: canteenObj?.name || 'Campus Canteen',
      counterId: 'counter-1',
      counterName: 'Main Fulfillment Counter',
      pickupSlotId: slotId,
      pickupSlotDisplay: `${slot.startTime} – ${slot.endTime}`,
      orderType,
      status: 'CONFIRMED',
      paymentStatus: payResult.paymentStatus,
      paymentMethod,
      totalAmount: totalAmt,
      tokenCode,
      qrCodeData: `MEALPULSE:ORDER:${orderId}:TOKEN:${tokenCode}`,
      estimatedPickupTime: new Date(Date.now() + 15 * 60000).toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      items: canteenCartItems.map(ci => ({
        id: `oi-${Math.random()}`,
        orderId,
        menuItemId: ci.menuItem.id,
        itemName: ci.menuItem.name,
        unitPrice: ci.menuItem.price,
        quantity: ci.quantity,
        subtotal: ci.menuItem.price * ci.quantity,
        fulfillmentType: ci.menuItem.fulfillmentType,
      })),
    };

    setPickupSlots(prev =>
      prev.map(s => {
        if (s.id === slotId) {
          const newReserved = s.currentReserved + canteenCartItems.reduce((acc, i) => acc + i.quantity, 0);
          return {
            ...s,
            currentReserved: newReserved,
            status: newReserved >= s.maxCapacity ? 'CLOSED' : newReserved >= s.maxCapacity * 0.85 ? 'ALMOST_FULL' : 'OPEN',
          };
        }
        return s;
      })
    );

    setMenuItems(prev =>
      prev.map(mi => {
        const itemInCart = canteenCartItems.find(ci => ci.menuItem.id === mi.id);
        if (itemInCart) {
          const newStock = Math.max(0, mi.currentStockQty - itemInCart.quantity);
          return { ...mi, currentStockQty: newStock, isAvailable: newStock > 0 };
        }
        return mi;
      })
    );

    setOrders(prev => [newOrder, ...prev]);
    setCart(prev => prev.filter(ci => ci.canteen.id !== canteenId));

    return {
      success: true,
      orderId,
      message: `Order ${newOrder.orderNumber} confirmed! Pickup Slot: ${newOrder.pickupSlotDisplay}`,
    };
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev =>
      prev.map(ord => (ord.id === orderId ? { ...ord, status: newStatus, updatedAt: new Date().toISOString() } : ord))
    );
  };

  const toggleMenuItemAvailability = (itemId: string) => {
    setMenuItems(prev =>
      prev.map(item => (item.id === itemId ? { ...item, isAvailable: !item.isAvailable } : item))
    );
  };

  const updateInventoryStock = (itemId: string, newQty: number) => {
    setInventory(prev =>
      prev.map(item => {
        if (item.id === itemId) {
          const status = newQty <= item.minThreshold * 0.3 ? 'CRITICAL' : newQty <= item.minThreshold ? 'LOW' : 'OPTIMAL';
          return { ...item, currentQuantity: newQty, status };
        }
        return item;
      })
    );
  };

  const verifyOrderPickup = (tokenOrQr: string): { success: boolean; order?: Order; message: string } => {
    const cleanSearch = tokenOrQr.trim().toUpperCase();
    const foundOrder = orders.find(
      o => o.tokenCode.toUpperCase() === cleanSearch || o.orderNumber.toUpperCase() === cleanSearch || o.qrCodeData.includes(cleanSearch)
    );

    if (!foundOrder) {
      return { success: false, message: 'Invalid Token or QR Code. Order not found in database.' };
    }

    if (foundOrder.status === 'PICKED_UP') {
      return { success: false, order: foundOrder, message: `Order ${foundOrder.orderNumber} has ALREADY been picked up!` };
    }

    updateOrderStatus(foundOrder.id, 'PICKED_UP');
    return {
      success: true,
      order: { ...foundOrder, status: 'PICKED_UP' },
      message: `Order ${foundOrder.orderNumber} verified & handed over to ${foundOrder.studentName}!`,
    };
  };

  const activeStudentOrder = orders.find(
    o => currentUser && o.studentId === currentUser.id && ['CREATED', 'CONFIRMED', 'QUEUED', 'PREPARING', 'READY'].includes(o.status)
  ) || null;

  return (
    <MealPulseContext.Provider
      value={{
        currentUser,
        login,
        logout,
        canteens,
        selectedCanteenId,
        setSelectedCanteenId,
        menuCategories,
        menuItems,
        pickupSlots,
        inventory,
        orders,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal,
        placeOrder,
        updateOrderStatus,
        toggleMenuItemAvailability,
        updateInventoryStock,
        analytics,
        activeStudentOrder,
        verifyOrderPickup,
      }}
    >
      {children}
    </MealPulseContext.Provider>
  );
}

export function useMealPulse() {
  const context = useContext(MealPulseContext);
  if (!context) {
    throw new Error('useMealPulse must be used within a MealPulseProvider');
  }
  return context;
}
