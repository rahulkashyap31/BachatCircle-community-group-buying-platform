import { Product, QuantityTier, PricingBreakdown, CartItem, DeliveryMethod } from '@/types';

/**
 * Formats a number to Indian Rupee currency format (e.g. ₹1,450 or ₹1.48 Lakh)
 */
export function formatINR(amount: number, compact = false): string {
  if (compact && amount >= 100000) {
    const lakhs = amount / 100000;
    return `₹${lakhs.toFixed(2).replace(/\.00$/, '')} L`;
  }
  if (compact && amount >= 1000) {
    const thousands = amount / 1000;
    return `₹${thousands.toFixed(1).replace(/\.0$/, '')}k`;
  }

  // Format with Indian numbering system (e.g., 1,23,456)
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));

  return `₹${formatted}`;
}

/**
 * Calculates current tier, next tier, progress and savings for a product.
 * Reusable across cards, deal detail page, cart and admin.
 */
export function calculateTierPricing(
  product: Product,
  additionalUnits = 0
): PricingBreakdown {
  const totalUnits = Math.max(0, product.currentUnits + additionalUnits);

  // Fallback if no tiers configured
  if (!product.tiers || product.tiers.length === 0) {
    const savingsPerUnit = Math.max(0, product.referenceMRP - product.confirmedPrice);
    const savingsPercentage = product.referenceMRP > 0
      ? Math.round((savingsPerUnit / product.referenceMRP) * 100)
      : 0;

    const dummyTier: QuantityTier = {
      tierNumber: 1,
      minUnits: 0,
      unitPrice: product.confirmedPrice,
      label: 'Confirmed Price',
    };

    return {
      effectiveUnitPrice: product.confirmedPrice,
      currentTier: dummyTier,
      nextTier: undefined,
      unitsToNextTier: 0,
      percentProgressToNextTier: 100,
      savingsPerUnit,
      savingsPercentage,
      hasReachedMaxTier: true,
    };
  }

  // Ensure tiers are sorted by minUnits ascending
  const sortedTiers = [...product.tiers].sort((a, b) => a.minUnits - b.minUnits);

  // Find the highest tier unlocked
  let currentTierIndex = 0;
  for (let i = 0; i < sortedTiers.length; i++) {
    if (totalUnits >= sortedTiers[i].minUnits) {
      currentTierIndex = i;
    }
  }

  const currentTier = sortedTiers[currentTierIndex];
  const hasReachedMaxTier = currentTierIndex === sortedTiers.length - 1;
  const nextTier = hasReachedMaxTier ? undefined : sortedTiers[currentTierIndex + 1];

  let unitsToNextTier = 0;
  let percentProgressToNextTier = 100;

  if (nextTier) {
    const prevMin = currentTier.minUnits;
    const nextMin = nextTier.minUnits;
    unitsToNextTier = Math.max(0, nextMin - totalUnits);

    const range = nextMin - prevMin;
    const progressWithinRange = Math.max(0, totalUnits - prevMin);
    percentProgressToNextTier = Math.min(100, Math.round((progressWithinRange / range) * 100));
  }

  const effectiveUnitPrice = currentTier.unitPrice;
  const savingsPerUnit = Math.max(0, product.referenceMRP - effectiveUnitPrice);
  const savingsPercentage = product.referenceMRP > 0
    ? Math.round((savingsPerUnit / product.referenceMRP) * 100)
    : 0;

  return {
    effectiveUnitPrice,
    currentTier,
    nextTier,
    unitsToNextTier,
    percentProgressToNextTier,
    savingsPerUnit,
    savingsPercentage,
    hasReachedMaxTier,
  };
}

/**
 * Calculates cart totals including group savings, MRP total, delivery fees, and final payable.
 */
export function calculateCartTotals(
  items: CartItem[],
  deliveryMethod: DeliveryMethod = 'society_hub'
) {
  let subtotal = 0;
  let mrpTotal = 0;
  let totalItemsCount = 0;

  items.forEach((item) => {
    const tierPricing = calculateTierPricing(item.product);
    const unitPrice = tierPricing.effectiveUnitPrice;
    const itemSubtotal = unitPrice * item.quantity;
    const itemMrp = item.product.referenceMRP * item.quantity;

    subtotal += itemSubtotal;
    mrpTotal += itemMrp;
    totalItemsCount += item.quantity;
  });

  const groupSavings = Math.max(0, mrpTotal - subtotal);
  const overallSavingsPercent = mrpTotal > 0 ? Math.round((groupSavings / mrpTotal) * 100) : 0;
  
  // Free for society clubhouse pickup, ₹25 for doorstep delivery to flat
  const deliveryFee = deliveryMethod === 'doorstep' ? 25 : 0;
  const totalPayable = subtotal + deliveryFee;

  return {
    subtotal,
    mrpTotal,
    groupSavings,
    overallSavingsPercent,
    deliveryFee,
    totalPayable,
    totalItemsCount,
  };
}

/**
 * Computes remaining time formatted string e.g. "4h 25m" or "1d 6h"
 */
export function formatTimeRemaining(
  deadlineIso: string,
  referenceNow?: number
): { text: string; isUrgent: boolean } {
  // Use client time if in browser, or fallback fixed reference for SSR/prerender stability
  const current = referenceNow ?? (typeof window !== 'undefined' ? Date.now() : 1792483200000);
  const diff = new Date(deadlineIso).getTime() - current;
  if (diff <= 0) {
    return { text: 'Deal Closed', isUrgent: false };
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const days = Math.floor(hours / 24);

  if (days > 0) {
    const remainingHours = hours % 24;
    return {
      text: `${days}d ${remainingHours}h remaining`,
      isUrgent: false,
    };
  }

  if (hours > 0) {
    return {
      text: `${hours}h ${minutes}m remaining`,
      isUrgent: hours < 6,
    };
  }

  return {
    text: `${minutes}m remaining`,
    isUrgent: true,
  };
}

