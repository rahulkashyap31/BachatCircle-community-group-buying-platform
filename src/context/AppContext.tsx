'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Society, SocietyOrder, Category, DeliveryMethod } from '@/types';
import { MOCK_PRODUCTS, MOCK_SOCIETIES, MOCK_ORDERS } from '@/lib/mockData';
import { calculateCartTotals, calculateTierPricing } from '@/lib/pricing';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  title: string;
  message?: string;
}

interface AppContextType {
  // Products & Search
  products: Product[];
  selectedCategory: Category;
  setSelectedCategory: (cat: Category) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredProducts: Product[];
  
  // Society
  currentSociety: Society;
  setCurrentSociety: (soc: Society) => void;
  allSocieties: Society[];

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartTotals: ReturnType<typeof calculateCartTotals>;
  deliveryMethod: DeliveryMethod;
  setDeliveryMethod: (method: DeliveryMethod) => void;

  // Orders
  orders: SocietyOrder[];
  placeOrder: (
    deliveryAddress: SocietyOrder['deliveryAddress'],
    deliveryMethod: DeliveryMethod
  ) => SocietyOrder;

  // Deal Details Modal
  selectedDealProduct: Product | null;
  openDealModal: (product: Product) => void;
  closeDealModal: () => void;

  // Cart Drawer
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  // Checkout Modal
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (type: 'success' | 'info' | 'error', title: string, message?: string) => void;
  removeToast: (id: string) => void;

  // User Mode (Client-side demonstration toggle)
  userRole: 'customer' | 'admin';
  setUserRole: (role: 'customer' | 'admin') => void;

  // Admin Actions
  updateProductTiers: (productId: string, updatedProduct: Partial<Product>) => void;
  addNewProduct: (newProduct: Product) => void;
  updateOrderStatus: (orderId: string, newStatus: SocietyOrder['status']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'bachatcircle_cart_v1';
const ORDERS_STORAGE_KEY = 'bachatcircle_orders_v1';
const PRODUCTS_STORAGE_KEY = 'bachatcircle_products_v1';

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Role switcher
  const [userRole, setUserRole] = useState<'customer' | 'admin'>('customer');

  // Societies
  const [currentSociety, setCurrentSociety] = useState<Society>(MOCK_SOCIETIES[0]);
  const allSocieties = MOCK_SOCIETIES;

  // Products
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Cart & Delivery
  const [cart, setCart] = useState<CartItem[]>([]);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('society_hub');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Orders
  const [orders, setOrders] = useState<SocietyOrder[]>(MOCK_ORDERS);

  // Active Deal Details Modal
  const [selectedDealProduct, setSelectedDealProduct] = useState<Product | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Hydration state check
  const [isMounted, setIsMounted] = useState(false);

  // Load persisted cart, orders & products from localStorage on mount
  useEffect(() => {
    setIsMounted(true);
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }
      const storedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (storedOrders) {
        setOrders(JSON.parse(storedOrders));
      }
      const storedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (storedProducts) {
        setProducts(JSON.parse(storedProducts));
      }
    } catch {
      // Local storage disabled or error
    }
  }, []);

  // Save cart changes
  useEffect(() => {
    if (!isMounted) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore write errors
    }
  }, [cart, isMounted]);

  // Save orders changes
  useEffect(() => {
    if (!isMounted) return;
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore write errors
    }
  }, [orders, isMounted]);

  // Save products changes (e.g. from admin)
  useEffect(() => {
    if (!isMounted) return;
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore write errors
    }
  }, [products, isMounted]);

  // Toast helper
  const addToast = (type: 'success' | 'info' | 'error', title: string, message?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart actions
  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        const newQty = existing.quantity + quantity;
        addToast(
          'success',
          `Updated ${product.name}`,
          `Quantity increased to ${newQty} items`
        );
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: newQty } : item
        );
      } else {
        addToast(
          'success',
          `Added to Bachat Circle!`,
          `${product.name} (${quantity} unit) added to your order.`
        );
        return [
          ...prev,
          {
            product,
            quantity,
            addedAt: new Date().toISOString(),
          },
        ];
      }
    });

    // Optionally increment product units to dynamically simulate community growth
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === product.id) {
          const updatedUnits = p.currentUnits + quantity;
          // check if next tier price becomes confirmed
          const pricing = calculateTierPricing({ ...p, currentUnits: updatedUnits });
          return {
            ...p,
            currentUnits: updatedUnits,
            confirmedPrice: pricing.effectiveUnitPrice,
          };
        }
        return p;
      })
    );
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    const itemToRemove = cart.find((i) => i.product.id === productId);
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    if (itemToRemove) {
      addToast('info', 'Item Removed', `${itemToRemove.product.name} removed from cart.`);
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  // Cart totals calculation using pure pricing logic
  const cartTotals = calculateCartTotals(cart, deliveryMethod);

  // Place simulated order
  const placeOrder = (
    deliveryAddress: SocietyOrder['deliveryAddress'],
    method: DeliveryMethod
  ): SocietyOrder => {
    const totals = calculateCartTotals(cart, method);
    const randomOtp = Math.floor(1000 + Math.random() * 9000).toString();
    const orderNum = Math.floor(1000 + Math.random() * 9000);
    const newOrderId = `BC-GVR-${orderNum}`;

    const newOrder: SocietyOrder = {
      id: newOrderId,
      societyId: currentSociety.id,
      societyName: currentSociety.name,
      orderDate: 'Just now',
      status: 'collecting',
      items: cart.map((item) => {
        const pricing = calculateTierPricing(item.product);
        const itemTotal = pricing.effectiveUnitPrice * item.quantity;
        const itemMrpTotal = item.product.referenceMRP * item.quantity;
        return {
          productId: item.product.id,
          productName: item.product.name,
          packSize: item.product.packSize,
          quantity: item.quantity,
          unitPrice: pricing.effectiveUnitPrice,
          mrp: item.product.referenceMRP,
          itemSavings: itemMrpTotal - itemTotal,
        };
      }),
      subtotal: totals.subtotal,
      groupSavings: totals.groupSavings,
      deliveryFee: totals.deliveryFee,
      totalPayable: totals.totalPayable,
      deliveryMethod: method,
      deliveryAddress,
      pickupOtp: randomOtp,
      estimatedDeliveryTime: currentSociety.nextDeliverySlot,
      campaignBatchId: `BATCH-OCT-W4-${currentSociety.id.toUpperCase()}`,
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    setIsCheckoutOpen(false);
    addToast(
      'success',
      'Order Confirmed! 🎉',
      `Order ${newOrderId} has been added to ${currentSociety.name}'s consolidated batch.`
    );

    return newOrder;
  };

  // Modal handlers
  const openDealModal = (product: Product) => {
    // Sync with freshest product state
    const fresh = products.find((p) => p.id === product.id) || product;
    setSelectedDealProduct(fresh);
  };

  const closeDealModal = () => {
    setSelectedDealProduct(null);
  };

  // Admin Actions
  const updateProductTiers = (productId: string, updatedProduct: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...updatedProduct } : p))
    );
    addToast('success', 'Product Updated', 'Product details and pricing tiers saved.');
  };

  const addNewProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    addToast('success', 'Campaign Created', `${newProduct.name} is now live in the society catalog.`);
  };

  const updateOrderStatus = (orderId: string, newStatus: SocietyOrder['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    addToast('info', 'Status Updated', `Order ${orderId} moved to ${newStatus}.`);
  };

  // Filtered products calculation
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;

    const query = searchQuery.trim().toLowerCase();
    if (!query) return matchesCategory;

    const matchesName = product.name.toLowerCase().includes(query);
    const matchesBrand = product.brand.toLowerCase().includes(query);
    const matchesHindi = product.hindiName?.toLowerCase().includes(query) ?? false;
    const matchesDesc = product.description.toLowerCase().includes(query);
    const matchesTags = product.tags?.some((t) => t.toLowerCase().includes(query)) ?? false;

    return matchesCategory && (matchesName || matchesBrand || matchesHindi || matchesDesc || matchesTags);
  });

  return (
    <AppContext.Provider
      value={{
        products,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        filteredProducts,
        currentSociety,
        setCurrentSociety,
        allSocieties,
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartTotals,
        deliveryMethod,
        setDeliveryMethod,
        orders,
        placeOrder,
        selectedDealProduct,
        openDealModal,
        closeDealModal,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        toasts,
        addToast,
        removeToast,
        userRole,
        setUserRole,
        updateProductTiers,
        addNewProduct,
        updateOrderStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

