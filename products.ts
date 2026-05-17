// =====================================================
// products.ts — Ürün Verisi
// MBP214 React Native — Nur Mina Özekes 20232425060
// =====================================================

export type Category =
  | 'tumu' | 'espresso' | 'soguk' | 'filtre'
  | 'mesrubat' | 'klasik' | 'tatli' | 'ekstra' | 'cekirdek';

export interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  tumu: 'Tümü',
  espresso: 'Espresso Bar',
  soguk: 'Soğuk Lezzetler',
  filtre: 'Filtre Kahveler',
  mesrubat: 'Meşrubatlar',
  klasik: 'Klasikler',
  tatli: 'Tatlılar',
  ekstra: 'Ekstralar',
  cekirdek: 'Çekirdek Kahve',
};

export const PRODUCTS: Product[] = [
  // ESPRESSO BAR
  { id: 101, name: 'Espresso', category: 'espresso', price: 90, description: 'Yoğun aromalı klasik espresso', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500&fit=crop', rating: 4.7, reviewCount: 42 },
  { id: 102, name: 'Double Espresso', category: 'espresso', price: 110, description: 'Çift shot espresso', image: 'https://images.unsplash.com/photo-1586005309510-fee1ad863c04?w=500&fit=crop', rating: 4.8, reviewCount: 38 },
  { id: 103, name: 'Lungo', category: 'espresso', price: 130, description: 'Daha uzun çekilmiş espresso', image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=500&fit=crop', rating: 4.5, reviewCount: 21 },
  { id: 104, name: 'Espresso Macchiato', category: 'espresso', price: 125, description: 'Süt köpüklü espresso', image: 'https://images.unsplash.com/photo-1557744886-f14d8bd7ed99?w=500&fit=crop', rating: 4.6, reviewCount: 55 },
  { id: 105, name: 'Americano', category: 'espresso', price: 150, description: 'Sıcak su ile inceltilmiş espresso', image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=500&fit=crop', rating: 4.9, reviewCount: 89 },
  { id: 106, name: 'Caffe Latte', category: 'espresso', price: 175, description: 'Bol sütlü espresso', image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&fit=crop', rating: 4.8, reviewCount: 76 },
  { id: 107, name: 'Cappuccino', category: 'espresso', price: 175, description: 'Bol köpüklü espresso', image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=500&fit=crop', rating: 4.7, reviewCount: 33 },
  { id: 108, name: 'Flat White', category: 'espresso', price: 185, description: 'Mikro köpüklü yoğun espresso', image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=500&fit=crop', rating: 4.8, reviewCount: 61 },
  { id: 109, name: 'Cortado', category: 'espresso', price: 175, description: 'Eşit oranda süt ve espresso', image: 'https://images.unsplash.com/photo-1534685116345-4201e74de241?w=500&fit=crop', rating: 4.9, reviewCount: 28 },
  { id: 110, name: 'Caffe Mocha', category: 'espresso', price: 220, description: 'Çikolatalı ve sütlü espresso', image: 'https://images.unsplash.com/photo-1553909489-cd47cebebea8?w=500&fit=crop', rating: 4.6, reviewCount: 44 },
  // SOĞUK LEZZETLER
  { id: 201, name: 'Cold Brew', category: 'soguk', price: 175, description: '24 saat demlenen soğuk kahve', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&fit=crop', rating: 4.9, reviewCount: 67 },
  { id: 202, name: 'Iced Latte', category: 'soguk', price: 185, description: 'Buzlu sütlü espresso', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&fit=crop', rating: 4.8, reviewCount: 54 },
  { id: 203, name: 'Iced Cappuccino', category: 'soguk', price: 185, description: 'Buzlu köpüklü espresso', image: 'https://images.unsplash.com/photo-1562802378-063ec186a863?w=500&fit=crop', rating: 4.7, reviewCount: 41 },
  { id: 204, name: 'Frappe', category: 'soguk', price: 195, description: 'Blenderdan geçirilmiş buzlu kahve', image: 'https://images.unsplash.com/photo-1570197571499-166b36435e9f?w=500&fit=crop', rating: 4.6, reviewCount: 38 },
  { id: 205, name: 'Iced Mocha', category: 'soguk', price: 220, description: 'Buzlu çikolatalı espresso', image: 'https://images.unsplash.com/photo-1609805426952-0b92793c6f9e?w=500&fit=crop', rating: 4.8, reviewCount: 29 },
  { id: 206, name: 'Affogato', category: 'soguk', price: 180, description: 'Espresso ve dondurma', image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=500&fit=crop', rating: 4.9, reviewCount: 22 },
  // FİLTRE KAHVELER
  { id: 301, name: 'Filtre Kahve', category: 'filtre', price: 150, description: 'Günlük taze çekilen filtre kahve', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&fit=crop', rating: 4.7, reviewCount: 53 },
  { id: 302, name: 'Pour Over', category: 'filtre', price: 185, description: 'V60 ile el yapımı pour over', image: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=500&fit=crop', rating: 4.9, reviewCount: 31 },
  { id: 303, name: 'French Press', category: 'filtre', price: 175, description: 'Klasik French Press demleme', image: 'https://images.unsplash.com/photo-1606791405792-1004f1718d0c?w=500&fit=crop', rating: 4.6, reviewCount: 24 },
  { id: 304, name: 'Chemex', category: 'filtre', price: 195, description: 'Chemex ile kristal berraklığında kahve', image: 'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?w=500&fit=crop', rating: 4.8, reviewCount: 18 },
  // MEŞRUBATLAR
  { id: 401, name: 'Limonata', category: 'mesrubat', price: 100, description: 'Taze sıkılmış limonata', image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=500&fit=crop', rating: 4.5, reviewCount: 44 },
  { id: 402, name: 'Portakal Suyu', category: 'mesrubat', price: 90, description: 'Taze sıkılmış portakal suyu', image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&fit=crop', rating: 4.4, reviewCount: 37 },
  { id: 403, name: 'Maden Suyu', category: 'mesrubat', price: 40, description: 'Soğuk maden suyu', image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500&fit=crop', rating: 4.2, reviewCount: 15 },
  // KLASİKLER
  { id: 501, name: 'Çay', category: 'klasik', price: 40, description: 'Demlikten taze çay', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&fit=crop', rating: 4.5, reviewCount: 62 },
  { id: 502, name: 'Salep', category: 'klasik', price: 200, description: 'Geleneksel Türk salebi', image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=500&fit=crop', rating: 4.8, reviewCount: 29 },
  { id: 503, name: 'Sıcak Çikolata', category: 'klasik', price: 200, description: 'Kadifemsi sıcak çikolata', image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=500&fit=crop', rating: 4.7, reviewCount: 48 },
  { id: 504, name: 'Chai Tea Latte', category: 'klasik', price: 200, description: 'Baharatlı çay ve süt', image: 'https://images.unsplash.com/photo-1648032463244-20e9b73da98c?w=500&fit=crop', rating: 4.6, reviewCount: 35 },
  // TATLILAR
  { id: 601, name: 'Cheesecake', category: 'tatli', price: 200, description: 'Ev yapımı New York cheesecake', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&fit=crop', rating: 4.9, reviewCount: 58 },
  { id: 602, name: 'Brownie', category: 'tatli', price: 150, description: 'Çift çikolatalı ıslak brownie', image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500&fit=crop', rating: 4.8, reviewCount: 45 },
  { id: 603, name: 'Niki the Cake', category: 'tatli', price: 125, description: "Niki'nin özel pastası", image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&fit=crop', rating: 4.9, reviewCount: 39 },
  { id: 604, name: 'Chocolate Chip Cookie', category: 'tatli', price: 75, description: 'Taze pişmiş çikolatalı kurabiye', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&fit=crop', rating: 4.7, reviewCount: 31 },
  { id: 605, name: 'Croissant', category: 'tatli', price: 100, description: 'Tereyağlı çıtır kruvasan', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&fit=crop', rating: 4.6, reviewCount: 27 },
  // EKSTRALAR
  { id: 701, name: 'Ekstra Shot', category: 'ekstra', price: 30, description: 'Kahvenize ekstra espresso shot', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500&fit=crop', rating: 4.5, reviewCount: 12 },
  { id: 702, name: 'Şurup', category: 'ekstra', price: 25, description: 'Vanilyalı veya karamelli şurup', image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500&fit=crop', rating: 4.4, reviewCount: 9 },
  // ÇEKİRDEK KAHVE
  { id: 801, name: 'Ethiopia Yirgacheffe', category: 'cekirdek', price: 450, description: 'Çiçeksi ve meyveli Etiyopya çekirdeği', image: 'https://images.unsplash.com/photo-1559525839-8f275eef5562?w=500&fit=crop', rating: 4.9, reviewCount: 24 },
  { id: 802, name: 'Colombia Huila', category: 'cekirdek', price: 400, description: 'Karamelli ve fındıklı Kolombiya çekirdeği', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500&fit=crop', rating: 4.8, reviewCount: 19 },
  { id: 803, name: 'Brazil Santos', category: 'cekirdek', price: 350, description: 'Yumuşak ve çikolatalı Brezilya çekirdeği', image: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=500&fit=crop', rating: 4.7, reviewCount: 16 },
];
