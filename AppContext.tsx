// =====================================================
// AppContext.tsx — Global State (Auth + Sepet + Favoriler)
// MBP214 React Native — Nur Mina Özekes 20232425060
// =====================================================

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Product } from '@/data/products';
import { User, Role, USERS_DATA, Order, SEED_ORDERS, Review, SEED_REVIEWS } from '@/data/users';

// ── Tipleri ──────────────────────────────────────────
export interface CartItem extends Product { qty: number; }

interface AppContextType {
  // Auth
  currentUser: Omit<User, 'password'> | null;
  login: (email: string, password: string) => { success: boolean; message: string };
  register: (name: string, email: string, password: string, role: Role) => { success: boolean; message: string };
  logout: () => void;
  // Sepet
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQty: (id: number, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  // Favoriler
  favorites: number[];
  toggleFavorite: (id: number) => void;
  // Siparişler
  orders: Order[];
  placeOrder: () => boolean;
  // Yorumlar
  reviews: Review[];
  addReview: (productId: number, rating: number, comment: string) => boolean;
}

// ── Context ──────────────────────────────────────────
const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<Omit<User, 'password'> | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [orders, setOrders] = useState<Order[]>(SEED_ORDERS);
  const [reviews, setReviews] = useState<Review[]>(SEED_REVIEWS);

  // ── Auth ─────────────────────────────────────────
  const login = useCallback((email: string, password: string) => {
    const user = USERS_DATA.find(u => u.email === email && u.password === password);
    if (!user) return { success: false, message: 'E-posta veya şifre hatalı.' };
    const { password: _pw, ...safeUser } = user;
    void _pw;
    setCurrentUser(safeUser);
    return { success: true, message: '' };
  }, []);

  const register = useCallback((name: string, email: string, password: string, role: Role = 'ogrenci') => {
    const exists = USERS_DATA.find(u => u.email === email);
    if (exists) return { success: false, message: 'Bu e-posta zaten kayıtlı.' };
    const newUser: User = { id: Date.now(), name, email, password, role, totalOrders: 0, totalSpent: 0 };
    USERS_DATA.push(newUser);
    const { password: _pw, ...safeUser } = newUser;
    void _pw;
    setCurrentUser(safeUser);
    return { success: true, message: '' };
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setCart([]);
    setFavorites([]);
  }, []);

  // ── Sepet ─────────────────────────────────────────
  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id: number) => {
    setCart(prev => prev.filter(i => i.id !== id));
  }, []);

  const updateQty = useCallback((id: number, delta: number) => {
    setCart(prev => {
      const item = prev.find(i => i.id === id);
      if (!item) return prev;
      if (item.qty + delta <= 0) return prev.filter(i => i.id !== id);
      return prev.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i);
    });
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  // ── Favoriler ─────────────────────────────────────
  const toggleFavorite = useCallback((id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  }, []);

  // ── Siparişler ────────────────────────────────────
  const placeOrder = useCallback(() => {
    if (!currentUser || cart.length === 0) return false;
    const newOrder: Order = {
      id: Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      items: cart.map(i => ({ productId: i.id, name: i.name, price: i.price, qty: i.qty })),
      total: cartTotal,
      status: 'bekliyor',
      date: new Date().toISOString(),
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    return true;
  }, [currentUser, cart, cartTotal]);

  // ── Yorumlar ──────────────────────────────────────
  const addReview = useCallback((productId: number, rating: number, comment: string) => {
    if (!currentUser) return false;
    const already = reviews.find(r => r.productId === productId && r.userId === currentUser.id);
    if (already) return false;
    const rev: Review = {
      id: Date.now(),
      productId,
      userId: currentUser.id,
      userName: currentUser.name,
      rating,
      comment,
      date: new Date().toISOString(),
      status: 'onaylandi',
    };
    setReviews(prev => [rev, ...prev]);
    return true;
  }, [currentUser, reviews]);

  return (
    <AppContext.Provider value={{
      currentUser, login, register, logout,
      cart, addToCart, removeFromCart, updateQty, clearCart, cartTotal, cartCount,
      favorites, toggleFavorite,
      orders, placeOrder,
      reviews, addReview,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
