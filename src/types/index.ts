export type Category = 
  | 'all'
  | 'atta-flours'
  | 'rice-grains'
  | 'edible-oils'
  | 'dals-pulses'
  | 'household'
  | 'tea-spices';

export interface QuantityTier {
  tierNumber: number;
  minUnits: number;
  unitPrice: number; // in INR
  label: string; // e.g. "Club Tier", "Wholesale Tier", "Super Wholesale"
}

export interface Product {
  id: string;
  name: string;
  hindiName?: string;
  brand: string;
  category: Category;
  packSize: string;
  description: string;
  imageUrl: string;
  referenceMRP: number; // Normal supermarket/Kirana price
  confirmedPrice: number; // Current unlocked group price
  currentUnits: number; // Total units ordered by society so far
  targetUnits: number; // Units needed for max discount tier
  totalBuyers: number; // Unique households who ordered
  tiers: QuantityTier[]; // Configurable quantity tiers
  endsAt: string; // ISO date string for campaign deadline
  estimatedDelivery: string; // Human readable delivery slot
  deliveryDate: string; // e.g. "Thursday, Oct 24"
  collectionPoint: string; // e.g. "Tower B Clubhouse"
  isFeatured?: boolean;
  isBestSaving?: boolean;
  tags?: string[];
  inStock: boolean;
  wholesalerPartner: string; // e.g. "Delhi Grain & Oil Mandi Direct"
}

export interface CartItem {
  product: Product;
  quantity: number;
  addedAt: string;
}

export type OrderStatus =
  | 'collecting' // Collecting orders from neighbors
  | 'threshold_reached' // Required units reached, supplier confirmed
  | 'confirmed' // Order batch confirmed with distributor
  | 'preparing' // Wholesaler sorting & packing society batch
  | 'out_for_delivery' // Delivery truck on way to society hub
  | 'delivered'; // Delivered to Society Hub / Flat

export type DeliveryMethod = 'society_hub' | 'doorstep';

export interface SocietyOrder {
  id: string;
  societyId: string;
  societyName: string;
  orderDate: string;
  status: OrderStatus;
  items: {
    productId: string;
    productName: string;
    packSize: string;
    quantity: number;
    unitPrice: number;
    mrp: number;
    itemSavings: number;
  }[];
  subtotal: number;
  groupSavings: number;
  deliveryFee: number;
  totalPayable: number;
  deliveryMethod: DeliveryMethod;
  deliveryAddress: {
    tower: string;
    flatNumber: string;
    residentName: string;
    phoneNumber: string;
    notes?: string;
  };
  pickupOtp?: string;
  estimatedDeliveryTime: string;
  campaignBatchId: string;
}

export interface Society {
  id: string;
  name: string;
  locality: string;
  city: string;
  totalFlats: number;
  activeHouseholds: number;
  cumulativeSavings: number; // In INR
  activeCampaignsCount: number;
  coordinatorName: string;
  coordinatorContact: string;
  coordinatorFlat: string;
  hubLocation: string;
  nextDeliverySlot: string;
  inviteCode: string;
}

export interface PricingBreakdown {
  effectiveUnitPrice: number;
  currentTier: QuantityTier;
  nextTier?: QuantityTier;
  unitsToNextTier: number;
  percentProgressToNextTier: number;
  savingsPerUnit: number;
  savingsPercentage: number;
  hasReachedMaxTier: boolean;
}

