# BachatCircle (बचत सर्कल)
> **"Buy together. Save together."**

BachatCircle is a community group-buying platform for Indian residential societies. Neighbors combine their grocery and household orders into unified bulk batches to unlock wholesale distributor pricing directly from mandis, mills, and FMCG master depots.

---

## 🌟 Highlights & Key Features

### 1. 🛒 Complete Grocery-Shopping Home Page
- **Society Selector**: Preconfigured with **Green Valley Residency (Sector 62)**, with one-click switching to *Palm Grove Heights* and *Silver Oaks Estate*.
- **Dynamic Greeting**: Time-aware greeting ("Good morning!", "Good afternoon!", "Good evening!") with live active neighbor counters.
- **Hero Banner**: Explains group buying mechanics and community wholesale discounts.
- **Community Savings Card**: Real-time aggregate metric display showing ₹1,48,200 collective society savings, 94.2% tier unlock rate, and next bulk delivery schedule.
- **Category Chips**: Filter staples across *Atta & Flours*, *Basmati & Grains*, *Edible Oils & Ghee*, *Dals & Pulses*, *Household & Cleaning*, and *Tea & Spices*.
- **Active Group Deals**: Live deals displaying confirmed group prices, savings badges, participant counts, and remaining time countdowns.
- **How It Works**: 4-step visual roadmap (Select Staples → Neighbors Order → Tiers Unlock → Consolidated Delivery).
- **Mobile Navigation**: Sticky bottom navigation bar optimized for mobile phones (Home, Deals, Society, Orders, Cart).

### 2. 🏷️ Product Cards & Volume Discount Tiers
- **Pricing Clarity**: Confirmed group price vs. Retail MRP struck-through, with item savings callouts (e.g., *Save ₹130 (24%)*).
- **Progress Towards Next Tier**: Visual progress bar showing units locked, next price target, and remaining units needed to trigger the next discount.
- **Indian Staples Catalog**:
  - *Daawat Rozana Gold Basmati Rice, 5 kg*
  - *Aashirvaad Shudh Chakki Whole Wheat Atta, 10 kg*
  - *Fortune Sunlite Refined Sunflower Oil, 5 L Can*
  - *Tata Sampann Unpolished Toor Dal, 1 kg*
  - *Surf Excel Matic Top Load Detergent Powder, 2 kg*
  - *Vim Dishwash Liquid Gel Lemon, 750 ml*
  - *Amul Pure Desi Ghee Tin, 1 L*
  - *Brooke Bond Red Label Tea, 1 kg*

### 3. 🔍 Deal Details Experience
- Accessible via quick modal or deep-linked URL (`/deals/[id]`).
- Transparent price breakdown (Wholesale base vs. Retail markup vs. BachatCircle 5% logistics fee).
- Interactive 3-tier quantity ladder (*Club Tier*, *Wholesale Tier*, *Mandi Direct Mega Tier*).
- Interactive quantity selector with live savings counter.
- WhatsApp deal share button with auto-generated text for society groups.
- Direct delivery schedule and Clubhouse hub pickup information.

### 4. 🛍️ Shopping Cart & Checkout
- Persistent cart state across page refreshes via `localStorage`.
- Item-level quantity updates and removal with toasts.
- **Delivery Preferences**:
  - **Society Hub (Tower B Clubhouse / Gate 2)** — **FREE** (Single-truck zero-waste delivery).
  - **Doorstep Delivery to Flat** — **₹25** nominal flat fee.
- Address form with Tower selection, flat number, resident name, 10-digit mobile validation, and security instructions.
- Simulated payment options: **UPI / QR Code**, **Cash on Delivery to Coordinator**, or **Society Wallet**.
- Simulated Order Confirmation with unique Order ID (`BC-GVR-XXXX`), pickup OTP, and WhatsApp sharing.

### 5. 📦 My Orders Pipeline
- Visual 6-stage order tracking pipeline:
  1. *Collecting orders*
  2. *Threshold reached*
  3. *Order confirmed*
  4. *Preparing order*
  5. *Out for delivery*
  6. *Delivered*
- Order history with item breakdown, collective savings, and pickup OTP display.

### 6. 🏢 My Society Hub (`/society`)
- Resident coordinator information (Rajesh Khanna, Tower B-404).
- Single-drop collection hub details (Clubhouse & Gate 2).
- Society invite code (`GVR-BACHATMEMBER`) with copyable link.
- Upcoming bulk delivery schedule windows.

### 7. 🛡️ Prototype Admin Dashboard (`/admin`)
- Accessible via top toggle or direct URL (`/admin`).
- High-level KPIs: Total Society GMV, Community Savings Generated, Consolidated Batch Orders.
- Active campaigns manager with interactive "+5 Neighbors Buy" volume simulator.
- Wholesaler Purchase Order generator for batch fulfillment.
- Campaign creation modal with 3 configurable quantity discount tiers.
- Client-side order status switcher.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: Next.js 16 (App Router) with React 19 & Turbopack
- **Language**: TypeScript (Strict typing)
- **Styling**: Tailwind CSS v4 with custom Indian consumer startup palette:
  - Deep Forest Green (`#0F3D2E`, `#14432A`)
  - Off-white warm background (`#FAF9F5`)
  - Soft Mint Green (`#DCFCE7`, `#047857`)
  - Warm Amber accents (`#F59E0B`, `#FEF3C7`)
- **Icons**: Lucide React
- **Modular Data Architecture**:
  - `src/types/index.ts`: Data types & interfaces
  - `src/lib/pricing.ts`: Reusable, centralized pricing calculation engine
  - `src/lib/mockData.ts`: Realistic mock data with Indian brands and society details
  - `src/context/AppContext.tsx`: Shared state for Cart, Orders, Societies, Toasts, and Admin actions (ready for Supabase migration)

---

## 🚀 Running Locally

### 1. Prerequisites
- Node.js (v18.18.0 or newer; tested on Node v24)
- npm or pnpm

### 2. Installation
```bash
# Clone the repository and navigate into the folder
cd society-app

# Install dependencies
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your mobile or desktop browser.

### 4. Build for Production
```bash
npm run build
npm run start
```

### 5. Lint & Type Check
```bash
npm run lint
```

---

## 🇮🇳 Designed for Indian Apartment Societies
All prices and savings are formatted in Indian Rupees (₹) using Indian numbering standards (`₹1,250` and `₹1.48 L`). All data is clearly labeled as an illustrative MVP prototype for Indian residential communities.
