// =====================================================
// users.ts — Kullanıcı ve Auth Verileri
// MBP214 React Native — Nur Mina Özekes 20232425060
// =====================================================

export type Role = 'admin' | 'ogrenci' | 'akademisyen' | 'idari';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: Role;
  totalOrders: number;
  totalSpent: number;
}

export const USERS_DATA: User[] = [
  { id: 1, name: 'Admin Niki', email: 'admin@nikicafe.com', password: 'admin123', role: 'admin', totalOrders: 0, totalSpent: 0 },
  { id: 2, name: 'Nur Mina Özekes', email: 'mina@ieu.edu.tr', password: 'mina123', role: 'ogrenci', totalOrders: 5, totalSpent: 850 },
  { id: 3, name: 'Prof. Dr. Ahmet Yılmaz', email: 'ahmet@ieu.edu.tr', password: 'ahmet123', role: 'akademisyen', totalOrders: 12, totalSpent: 1920 },
  { id: 4, name: 'Zeynep Kaya', email: 'zeynep@ieu.edu.tr', password: 'zeynep123', role: 'idari', totalOrders: 8, totalSpent: 1100 },
];

export const ROLE_LABELS: Record<Role, string> = {
  admin: 'Admin',
  ogrenci: 'Öğrenci',
  akademisyen: 'Akademisyen',
  idari: 'İdari Personel',
};

export interface Order {
  id: number;
  userId: number;
  userName: string;
  items: { productId: number; name: string; price: number; qty: number }[];
  total: number;
  status: 'bekliyor' | 'hazirlaniyor' | 'hazir' | 'tamamlandi';
  date: string;
}

export const SEED_ORDERS: Order[] = [
  { id: 1001, userId: 2, userName: 'Nur Mina Özekes', items: [{ productId: 106, name: 'Caffe Latte', price: 175, qty: 1 }, { productId: 601, name: 'Cheesecake', price: 200, qty: 1 }], total: 375, status: 'tamamlandi', date: '2026-03-25T10:30:00' },
  { id: 1002, userId: 2, userName: 'Nur Mina Özekes', items: [{ productId: 107, name: 'Cappuccino', price: 175, qty: 2 }], total: 350, status: 'tamamlandi', date: '2026-04-10T09:15:00' },
  { id: 1003, userId: 3, userName: 'Prof. Dr. Ahmet Yılmaz', items: [{ productId: 301, name: 'Filtre Kahve', price: 150, qty: 1 }, { productId: 603, name: 'Niki the Cake', price: 125, qty: 1 }], total: 275, status: 'hazirlaniyor', date: '2026-05-09T11:00:00' },
  { id: 1004, userId: 4, userName: 'Zeynep Kaya', items: [{ productId: 201, name: 'Cold Brew', price: 175, qty: 1 }, { productId: 604, name: 'Chocolate Chip Cookie', price: 75, qty: 2 }], total: 325, status: 'tamamlandi', date: '2026-04-28T14:20:00' },
];

export interface Review {
  id: number;
  productId: number;
  userId: number;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  status: 'onaylandi' | 'bekliyor';
}

export const SEED_REVIEWS: Review[] = [
  { id: 201, productId: 106, userId: 2, userName: 'Nur Mina Özekes', rating: 5, comment: 'Mükemmel bir latte! Süt köpüğü tam kıvamında.', date: '2026-03-26T09:00:00', status: 'onaylandi' },
  { id: 202, productId: 603, userId: 3, userName: 'Prof. Dr. Ahmet Yılmaz', rating: 5, comment: 'Niki the Cake gerçekten eşsiz, kesinlikle deneyin!', date: '2026-04-11T14:00:00', status: 'onaylandi' },
  { id: 203, productId: 107, userId: 4, userName: 'Zeynep Kaya', rating: 4, comment: 'Cappuccino çok güzeldi, biraz daha köpük olabilirdi.', date: '2026-04-15T10:30:00', status: 'onaylandi' },
];
