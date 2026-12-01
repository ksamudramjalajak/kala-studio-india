import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { COUPONS, INITIAL_ORDERS, INITIAL_PRODUCTS } from '../data/products';
import {
  Address,
  CartItem,
  Category,
  CouponInfo,
  CurrencyCode,
  FilterState,
  Order,
  Product,
  ProductReview,
  ShippingMethod,
  ToastItem,
  UserProfile,
} from '../types';

interface StoreContextValue {
  products: Product[];
  filteredProducts: Product[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  setCategory: (cat: Category) => void;

  // Theme & Currency
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;

  // Cart
  cart: CartItem[];
  savedForLater: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  appliedCoupon: CouponInfo | null;
  discountAmount: number;
  giftWrap: boolean;
  setGiftWrap: (v: boolean) => void;
  orderNote: string;
  setOrderNote: (v: string) => void;
  addToCart: (productId: string, color?: string, size?: string, quantity?: number) => void;
  updateCartQty: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  saveItemForLater: (key: string) => void;
  moveSavedToCart: (key: string) => void;
  removeSavedItem: (key: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  moveAllWishlistToCart: () => void;

  // Compare
  compareIds: string[];
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;

  // Recently Viewed
  recentlyViewed: string[];
  recordView: (productId: string) => void;

  // Reviews
  addReview: (
    productId: string,
    review: Omit<ProductReview, 'id' | 'date' | 'verified' | 'helpful'>
  ) => void;
  toggleHelpfulReview: (productId: string, reviewId: string) => void;

  // Account & Orders
  user: UserProfile | null;
  orders: Order[];
  loginDemoUser: (name?: string, email?: string) => void;
  logoutUser: () => void;
  addSavedAddress: (addr: Omit<Address, 'id'>) => void;
  placeOrder: (params: {
    address: Address;
    shippingMethod: ShippingMethod;
    paymentMethod: string;
    paymentLast4: string;
  }) => Order;
  reorderItems: (order: Order) => void;

  // UI Drawers / Modals
  isCartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  isWishlistOpen: boolean;
  setWishlistOpen: (v: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  isCompareOpen: boolean;
  setCompareOpen: (v: boolean) => void;
  isCheckoutOpen: boolean;
  setCheckoutOpen: (v: boolean) => void;
  isAccountOpen: boolean;
  setAccountOpen: (v: boolean) => void;
  accountTab: 'orders' | 'profile' | 'addresses';
  setAccountTab: (t: 'orders' | 'profile' | 'addresses') => void;
  activeProductId: string | null;
  openProductModal: (productId: string) => void;
  closeProductModal: () => void;

  // Toasts
  toasts: ToastItem[];
  showToast: (message: string, type?: ToastItem['type']) => void;
  dismissToast: (id: string) => void;
}

const DEFAULT_FILTERS: FilterState = {
  category: 'All',
  search: '',
  minPrice: 0,
  maxPrice: 100000,
  minRating: 0,
  color: '',
  inStockOnly: false,
  onSaleOnly: false,
  sortBy: 'featured',
};

const DEFAULT_USER: UserProfile = {
  name: 'Aarav Sharma',
  email: 'aarav.sharma@kalastudio.in',
  tier: 'Royal Patron',
  savedAddresses: [
    {
      id: 'addr-1',
      label: 'Indiranagar Studio',
      fullName: 'Aarav Sharma',
      email: 'aarav.sharma@kalastudio.in',
      phone: '+91 98450 71234',
      street: '42, 100 Feet Road, HAL 2nd Stage, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560038',
      country: 'India',
    },
    {
      id: 'addr-2',
      label: 'Bandra Home',
      fullName: 'Aarav Sharma',
      email: 'aarav.sharma@kalastudio.in',
      phone: '+91 98450 71234',
      street: '14 Pali Hill, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      postalCode: '400050',
      country: 'India',
    },
  ],
};

function loadLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() =>
    loadLS('kala_products', INITIAL_PRODUCTS)
  );
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    loadLS('kala_theme', 'light')
  );
  const [currency, setCurrency] = useState<CurrencyCode>(() =>
    loadLS('kala_currency', 'INR')
  );

  const [cart, setCart] = useState<CartItem[]>(() =>
    loadLS('kala_cart', [
      {
        key: 'swara-ref-h1__Raw Titanium__Standard Edition',
        productId: 'swara-ref-h1',
        color: 'Raw Titanium',
        size: 'Standard Edition',
        quantity: 1,
      },
    ])
  );
  const [savedForLater, setSavedForLater] = useState<CartItem[]>(() =>
    loadLS('kala_saved', [])
  );
  const [appliedCoupon, setAppliedCoupon] = useState<CouponInfo | null>(() =>
    loadLS('kala_coupon', null)
  );
  const [giftWrap, setGiftWrap] = useState<boolean>(false);
  const [orderNote, setOrderNote] = useState<string>('');

  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadLS('kala_wishlist', ['moradabad-lamp', 'darshan-camera'])
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    loadLS('kala_compare', [])
  );
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    loadLS('kala_recent', ['swara-ref-h1', 'chakra-75-kb'])
  );

  const [user, setUser] = useState<UserProfile | null>(() =>
    loadLS('kala_user', DEFAULT_USER)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    loadLS('kala_orders', INITIAL_ORDERS)
  );

  const [isCartOpen, setCartOpen] = useState(false);
  const [isWishlistOpen, setWishlistOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isCompareOpen, setCompareOpen] = useState(false);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [isAccountOpen, setAccountOpen] = useState(false);
  const [accountTab, setAccountTab] = useState<'orders' | 'profile' | 'addresses'>('orders');
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    localStorage.setItem('kala_products', JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    localStorage.setItem('kala_theme', JSON.stringify(theme));
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  useEffect(() => {
    localStorage.setItem('kala_currency', JSON.stringify(currency));
  }, [currency]);
  useEffect(() => {
    localStorage.setItem('kala_cart', JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem('kala_saved', JSON.stringify(savedForLater));
  }, [savedForLater]);
  useEffect(() => {
    localStorage.setItem('kala_coupon', JSON.stringify(appliedCoupon));
  }, [appliedCoupon]);
  useEffect(() => {
    localStorage.setItem('kala_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);
  useEffect(() => {
    localStorage.setItem('kala_compare', JSON.stringify(compareIds));
  }, [compareIds]);
  useEffect(() => {
    localStorage.setItem('kala_recent', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);
  useEffect(() => {
    localStorage.setItem('kala_user', JSON.stringify(user));
  }, [user]);
  useEffect(() => {
    localStorage.setItem('kala_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setActiveProductId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (message: string, type: ToastItem['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const setCategory = (cat: Category) => {
    setFilters((prev) => ({ ...prev, category: cat }));
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const filteredProducts = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const list = products.filter((p) => {
      if (filters.category !== 'All' && p.category !== filters.category) return false;
      if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;
      if (p.rating < filters.minRating) return false;
      if (filters.inStockOnly && p.stock <= 0) return false;
      if (filters.onSaleOnly && !p.originalPrice) return false;
      if (
        filters.color &&
        !p.colors.some((c) => c.name.toLowerCase().includes(filters.color.toLowerCase()))
      ) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (filters.sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'newest':
        sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
      case 'discount':
        sorted.sort((a, b) => {
          const da = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
          const db = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
          return db - da;
        });
        break;
      default:
        break;
    }
    return sorted;
  }, [products, filters]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const prod = products.find((p) => p.id === item.productId);
      return sum + (prod ? prod.price * item.quantity : 0);
    }, 0);
  }, [cart, products]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon || cartSubtotal <= 0) return 0;
    if (appliedCoupon.minSubtotal && cartSubtotal < appliedCoupon.minSubtotal) return 0;
    if (appliedCoupon.type === 'percent') {
      return Math.round((cartSubtotal * appliedCoupon.value) / 100);
    }
    if (appliedCoupon.type === 'fixed') {
      return Math.min(appliedCoupon.value, cartSubtotal);
    }
    return 0;
  }, [appliedCoupon, cartSubtotal]);

  const addToCart = (productId: string, color?: string, size?: string, quantity = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product || product.stock <= 0) {
      showToast('This item is currently out of stock.', 'warning');
      return;
    }
    const chosenColor = color || product.colors[0]?.name || 'Standard';
    const chosenSize = size || product.sizes[0] || 'Standard';
    const key = `${productId}__${chosenColor}__${chosenSize}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        const nextQty = Math.min(product.stock, existing.quantity + quantity);
        return prev.map((i) => (i.key === key ? { ...i, quantity: nextQty } : i));
      }
      return [
        ...prev,
        {
          key,
          productId,
          color: chosenColor,
          size: chosenSize,
          quantity: Math.min(product.stock, quantity),
        },
      ];
    });
    showToast(`Added ${product.name} to bag`);
  };

  const updateCartQty = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.key !== key) return item;
        const prod = products.find((p) => p.id === item.productId);
        const max = prod ? prod.stock : 99;
        return { ...item, quantity: Math.min(max, quantity) };
      })
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const saveItemForLater = (key: string) => {
    const item = cart.find((i) => i.key === key);
    if (!item) return;
    setCart((prev) => prev.filter((i) => i.key !== key));
    setSavedForLater((prev) => {
      if (prev.some((s) => s.key === key)) return prev;
      return [...prev, item];
    });
    showToast('Saved item for later', 'info');
  };

  const moveSavedToCart = (key: string) => {
    const item = savedForLater.find((i) => i.key === key);
    if (!item) return;
    setSavedForLater((prev) => prev.filter((i) => i.key !== key));
    addToCart(item.productId, item.color, item.size, item.quantity);
  };

  const removeSavedItem = (key: string) => {
    setSavedForLater((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setGiftWrap(false);
    setOrderNote('');
  };

  const applyCoupon = (rawCode: string): { ok: boolean; message: string } => {
    const normalized = rawCode.trim().toUpperCase();
    const found = COUPONS.find((c) => c.code === normalized);
    if (!found) {
      return { ok: false, message: `Invalid promo code "${normalized}". Try NAMASTE15.` };
    }
    if (found.minSubtotal && cartSubtotal < found.minSubtotal) {
      return {
        ok: false,
        message: `${found.code} requires a minimum subtotal of ₹${found.minSubtotal.toLocaleString('en-IN')}.`,
      };
    }
    setAppliedCoupon(found);
    showToast(`Promo ${found.code} applied: ${found.description}`);
    return { ok: true, message: found.description };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Promo code removed', 'info');
  };

  const toggleWishlist = (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast(`Removed ${prod?.name ?? 'item'} from wishlist`, 'info');
        return prev.filter((id) => id !== productId);
      }
      showToast(`Saved ${prod?.name ?? 'item'} to wishlist`);
      return [productId, ...prev];
    });
  };

  const moveAllWishlistToCart = () => {
    wishlist.forEach((id) => addToCart(id));
    setWishlist([]);
    setWishlistOpen(false);
    setCartOpen(true);
  };

  const toggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 4) {
        showToast('You can compare up to 4 objects at a time.', 'warning');
        return prev;
      }
      showToast('Added to product comparison', 'info');
      return [...prev, productId];
    });
  };

  const clearCompare = () => setCompareIds([]);

  const recordView = (productId: string) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 8));
  };

  const openProductModal = (productId: string) => {
    recordView(productId);
    setActiveProductId(productId);
  };

  const closeProductModal = () => setActiveProductId(null);

  const addReview = (
    productId: string,
    review: Omit<ProductReview, 'id' | 'date' | 'verified' | 'helpful'>
  ) => {
    const newReview: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      verified: true,
      helpful: 0,
    };
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const nextReviews = [newReview, ...p.reviews];
        const totalRating = p.rating * p.reviewCount + newReview.rating;
        const nextCount = p.reviewCount + 1;
        return {
          ...p,
          reviews: nextReviews,
          reviewCount: nextCount,
          rating: Number((totalRating / nextCount).toFixed(1)),
        };
      })
    );
    showToast('Dhanyavaad! Your verified review is now live.');
  };

  const toggleHelpfulReview = (productId: string, reviewId: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        return {
          ...p,
          reviews: p.reviews.map((r) => {
            if (r.id !== reviewId) return r;
            const voted = !r.voted;
            return { ...r, voted, helpful: r.helpful + (voted ? 1 : -1) };
          }),
        };
      })
    );
  };

  const loginDemoUser = (name = 'Aarav Sharma', email = 'aarav.sharma@kalastudio.in') => {
    setUser({
      name,
      email,
      tier: 'Royal Patron',
      savedAddresses: DEFAULT_USER.savedAddresses,
    });
    showToast(`Namaste, ${name}`);
  };

  const logoutUser = () => {
    setUser(null);
    showToast('Signed out of your Kala Studio account', 'info');
  };

  const addSavedAddress = (addr: Omit<Address, 'id'>) => {
    const newAddr: Address = { ...addr, id: `addr-${Date.now()}` };
    setUser((prev) =>
      prev
        ? { ...prev, savedAddresses: [newAddr, ...prev.savedAddresses] }
        : {
            name: addr.fullName,
            email: addr.email,
            tier: 'Kala Member',
            savedAddresses: [newAddr],
          }
    );
    showToast('Shipping address saved');
  };

  const placeOrder = ({
    address,
    shippingMethod,
    paymentMethod,
    paymentLast4,
  }: {
    address: Address;
    shippingMethod: ShippingMethod;
    paymentMethod: string;
    paymentLast4: string;
  }): Order => {
    const items = cart.map((c) => {
      const prod = products.find((p) => p.id === c.productId)!;
      return {
        productId: prod.id,
        name: prod.name,
        image: prod.image,
        color: c.color,
        size: c.size,
        quantity: c.quantity,
        unitPrice: prod.price,
      };
    });

    const freeShipEligible =
      cartSubtotal >= 2999 || appliedCoupon?.type === 'freeship';
    const shippingCost =
      shippingMethod === 'same-day'
        ? 499
        : shippingMethod === 'express'
        ? freeShipEligible
          ? 0
          : 299
        : freeShipEligible
        ? 0
        : 149;
    const giftCost = giftWrap ? 199 : 0;
    const taxable = Math.max(0, cartSubtotal - discountAmount + giftCost);
    const tax = Math.round(taxable * 0.12);
    const total = Math.round(taxable + shippingCost + tax);

    const etaDays = shippingMethod === 'same-day' ? 0 : shippingMethod === 'express' ? 2 : 5;
    const etaDate = new Date(Date.now() + etaDays * 86400000).toLocaleDateString('en-IN', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });

    const newOrder: Order = {
      id: `KLA-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      trackingNumber: `DLV${Math.floor(100000000 + Math.random() * 899999999)}IN`,
      createdAt: new Date().toISOString(),
      status: 'Placed',
      shippingMethod,
      estimatedDelivery: shippingMethod === 'same-day' ? 'Today by 9:00 PM' : etaDate,
      address,
      paymentMethod,
      paymentLast4,
      items,
      subtotal: cartSubtotal,
      discount: discountAmount,
      giftWrap,
      shippingCost,
      tax,
      total,
      couponCode: appliedCoupon?.code,
      orderNote: orderNote.trim() || undefined,
    };

    setProducts((prev) =>
      prev.map((p) => {
        const bought = cart
          .filter((c) => c.productId === p.id)
          .reduce((s, c) => s + c.quantity, 0);
        return bought > 0 ? { ...p, stock: Math.max(0, p.stock - bought) } : p;
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const reorderItems = (order: Order) => {
    order.items.forEach((item) => {
      addToCart(item.productId, item.color, item.size, item.quantity);
    });
    setAccountOpen(false);
    setCartOpen(true);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        filteredProducts,
        filters,
        setFilters,
        resetFilters,
        setCategory,
        theme,
        toggleTheme,
        currency,
        setCurrency,
        cart,
        savedForLater,
        cartCount,
        cartSubtotal,
        appliedCoupon,
        discountAmount,
        giftWrap,
        setGiftWrap,
        orderNote,
        setOrderNote,
        addToCart,
        updateCartQty,
        removeFromCart,
        saveItemForLater,
        moveSavedToCart,
        removeSavedItem,
        clearCart,
        applyCoupon,
        removeCoupon,
        wishlist,
        toggleWishlist,
        moveAllWishlistToCart,
        compareIds,
        toggleCompare,
        clearCompare,
        recentlyViewed,
        recordView,
        addReview,
        toggleHelpfulReview,
        user,
        orders,
        loginDemoUser,
        logoutUser,
        addSavedAddress,
        placeOrder,
        reorderItems,
        isCartOpen,
        setCartOpen,
        isWishlistOpen,
        setWishlistOpen,
        isSearchOpen,
        setSearchOpen,
        isCompareOpen,
        setCompareOpen,
        isCheckoutOpen,
        setCheckoutOpen,
        isAccountOpen,
        setAccountOpen,
        accountTab,
        setAccountTab,
        activeProductId,
        openProductModal,
        closeProductModal,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
