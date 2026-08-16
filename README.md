# 🥗 MealPulse — Smart Campus Canteen Management Platform

> **Smart campus dining, in sync.**

MealPulse is a production-structured web application designed to eliminate peak-hour campus canteen congestion, improve food availability visibility, streamline payments, and empower canteen operators with data-driven preparation decisions.

Instead of treating campus food ordering as a generic food-delivery application, MealPulse treats it as a **DEMAND MANAGEMENT SYSTEM**:
$$\text{Student Demand} \longrightarrow \text{Pickup Slot Allocation} \longrightarrow \text{Kitchen Capacity Planning} \longrightarrow \text{Preparation} \longrightarrow \text{QR/Token Pickup}$$

---

## 🎯 Core Problems Solved

1. **Peak-Hour Congestion Throttling**: Reduces massive lines during 7:00–8:00 PM dinner periods (where 200–300 students order simultaneously) by allocating capacity-aware 15-minute pickup slots.
2. **Menu Availability Visibility**: Live operational menu displays exact portion counts and prep times, preventing overselling.
3. **Streamlined Digital & Cash Payments**: Supports online UPI/Card payments alongside counter/cash fallback options for network failure resilience.
4. **Ingredient-Level Inventory Management**: Tracks stock levels (Rice, Chicken, Milk, Oil) with automated low-stock warnings and wastage logs.

---

## 🚀 Key Features & Architecture

### 1. Capacity-Aware Pickup Slot Engine
- **Configurable 15-Minute Windows**: (e.g. 7:00–7:15 PM, 7:15–7:30 PM).
- **Fulfillment Types & Prep Time Weighting**:
  - `READY_TO_SERVE`: Bottled water, packaged snacks (0.5 prep units).
  - `QUICK`: Tea, coffee, fresh juice (1.0 prep unit).
  - `MEDIUM`: Dosa, fried rice, noodles (1.5 prep units).
  - `BATCH`: Biryani, thalis, meals (2.0 prep units).
- **Slot Quota Enforcement**: Automatically updates slot meters (e.g. `38/40 - Almost Full`) and closes slots when capacity is reached (`CLOSED`).

### 2. Unified Single Authentication & Secure RBAC
- **Single Sign-In Entry**: All campus users sign in via a unified login interface at `/login`.
- **Server/Client AuthGuard Protection**: User profile role dictates routing (`STUDENT`, `STAFF`, `CANTEEN_MANAGER`, `COLLEGE_ADMIN`). Unauthorized routes (e.g. Student accessing `/admin/dashboard`) trigger an explicit **Access Restricted** guard.
- **Profile Avatar Dropdown**: Shows full name, email, student ID / designation, role badge, and session **Sign Out**.

### 3. Multi-Canteen Campus Model
Supports distinct campus food outlets under one college:
- 🍽️ **Main Central Canteen** (Thalis, Biryani, Meals)
- 🌙 **Hostel Block 3 Night Canteen** (Rolls, Parathas, Maggi)
- ☕ **Tech Block Espresso Bar** (Pastas, Sandwiches, Coffee)
- 🧃 **Fresh Juice & Shake Hub** (Smoothies, Fruit Juices)

If a student selects items across multiple canteens, MealPulse cleanly splits cart items into independent fulfillment queues.

---

## 👥 Role Capabilities

| Role | Access Route | Key Capabilities |
| :--- | :--- | :--- |
| **Student** | `/student/home` | Browse outlets, view live portion availability, select 15-min capacity slots, place immediate/scheduled orders, pay via UPI/Cash, track live order progress with QR code & token (`MP-412`). |
| **Kitchen Staff** | `/staff/dashboard` | Kitchen Display System (KDS), touch-friendly order queue, one-tap status updates (`Start Cooking`, `Mark Ready`), token & QR scanner pickup verification. |
| **Canteen Manager** | `/manager/dashboard` | Live order Kanban board, slot capacity tuning, menu item stock toggles (`IN STOCK` / `OUT OF STOCK`), ingredient stock logger. |
| **College Admin** | `/admin/dashboard` | Campus-wide analytics, 7:15–7:45 PM dinner peak congestion detection heatmap, revenue breakdown (UPI vs Cash), multi-canteen performance metrics. |

---

## 🔑 Evaluator Test Credentials

For quick evaluation, use these pre-configured test credentials on the [`/login`](http://localhost:3000/login) page:

| Role | Email | Password | Primary Persona |
| :--- | :--- | :--- | :--- |
| **Student** | `student@ait.edu` | `password123` | Arjun Mehta (Computer Science Dept) |
| **Canteen Manager** | `manager@ait.edu` | `password123` | Ramesh Kumar (Main Canteen Manager) |
| **Kitchen Staff** | `staff@ait.edu` | `password123` | Priya Sharma (Counter 1 Staff) |
| **College Admin** | `admin@ait.edu` | `password123` | Dr. V. K. Sharma (Director of Student Affairs) |

---

## 🗄️ Database Schema & Supabase Setup

The application includes a complete, production-grade PostgreSQL migration file located at:
[`supabase/migrations/20260816000000_mealpulse_schema.sql`](file:///c:/Users/Khechar/Desktop/MealPulse/supabase/migrations/20260816000000_mealpulse_schema.sql)

### Database Tables:
- `colleges`, `users`, `students`, `staff`, `canteens`, `counters`
- `menu_categories`, `menu_items`, `recipes`, `recipe_ingredients`
- `inventory_items`, `inventory_transactions`
- `pickup_slots`, `orders`, `order_items`, `payments`
- `order_status_history`, `pickup_verifications`, `notifications`, `reviews`

Row-Level Security (RLS) policies enforce data isolation between canteens and users.

---

## 🛠️ Project Structure

```text
MealPulse/
├── src/
│   ├── app/
│   │   ├── admin/dashboard/     # College Admin Campus Hub
│   │   ├── manager/dashboard/   # Canteen Manager Operations Console
│   │   ├── staff/dashboard/     # Kitchen Staff KDS & Scanner
│   │   ├── student/home/        # Student Portal & Order Tracker
│   │   ├── login/               # Unified Single Sign-In Page
│   │   ├── demo/                # Isolated Evaluator Launchpad
│   │   ├── globals.css          # Liquid Glass Campus Design Token Styles
│   │   ├── layout.tsx           # App Provider Wrapper & Metadata
│   │   └── page.tsx             # Root Auth Router
│   ├── components/
│   │   ├── admin/               # Admin Analytics & Heatmaps
│   │   ├── auth/                # AuthGuard Route Protection
│   │   ├── common/              # Header Navigation & Profile Menu
│   │   ├── manager/             # Manager Kanban & Stock Toggles
│   │   ├── staff/               # Kitchen Touch Interface & QR Scanner
│   │   └── student/             # Menu Browser, Slot Picker, Cart Drawer, Tracker
│   ├── lib/
│   │   ├── engine/              # Capacity, Inventory & Payment Engines
│   │   ├── store/               # Zustand / React Context State Manager
│   │   ├── supabase/            # Supabase Client Wrapper
│   │   └── utils.ts             # Currency, Badges, Token Generators
│   └── types/                   # TypeScript Data Definitions
├── supabase/
│   └── migrations/              # PostgreSQL Schema & Seed Scripts
├── tailwind.config.js           # Custom Visual Tokens & Glass Effects
└── package.json
```

---

## 💻 Getting Started

### Prerequisites
- Node.js v18.0.0 or higher
- npm or yarn

### Installation & Execution

1. **Clone Repository & Install Dependencies**:
   ```bash
   git clone https://github.com/khechar19/MealPulse.git
   cd MealPulse
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Open Browser**:
   Navigate to [`http://localhost:3000`](http://localhost:3000). You will be routed to the single authentication page.

---

## 📄 License

This project is built for higher-education campus food operations under the MIT License.
