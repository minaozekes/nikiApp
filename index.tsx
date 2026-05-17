// =====================================================
// index.tsx — Ana Sayfa (Hero + Popüler Ürünler)
// MBP214 React Native — Nur Mina Özekes 20232425060
// =====================================================

import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Image, FlatList, TextInput, SafeAreaView, StatusBar,
  useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { PRODUCTS, CATEGORY_LABELS, Category, Product } from '@/data/products';
import { useApp } from '@/context/AppContext';

// ── Küçük Bileşenler ────────────────────────────────
function NavBar() {
  const router = useRouter();
  const { cartCount } = useApp();
  return (
    <View style={styles.navbar}>
      <View style={styles.navLogo}>
        <Image
          source={require('@/assets/images/logo.png')}
          style={styles.navLogoImg}
          resizeMode="contain"
        />
        <View style={styles.navLogoTexts}>
          <Text style={styles.navLogoText}>NIKI <Text style={styles.navLogoGold}>CAFE</Text></Text>
          <Text style={styles.navSubText}>IEÜ Kampüs Kafesi</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.cartBtn} onPress={() => router.push('/sepet')}>
        <Text style={{ fontSize: 22 }}>🛒</Text>
        {cartCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{cartCount}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, toggleFavorite, favorites } = useApp();
  const isFav = favorites.includes(product.id);
  const { width } = useWindowDimensions();
  // Smaller image height for smaller screens
  const imgHeight = width < 380 ? 110 : 130;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/product/${product.id}`)}
      activeOpacity={0.85}
    >
      <View style={styles.cardImgWrap}>
        <Image source={{ uri: product.image }} style={[styles.cardImg, { height: imgHeight }]} resizeMode="cover" />
        <TouchableOpacity style={styles.favBtn} onPress={() => toggleFavorite(product.id)}>
          <Text style={{ fontSize: 16 }}>{isFav ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.cardName} numberOfLines={1}>{product.name}</Text>
        <Text style={styles.cardDesc} numberOfLines={1}>{product.description}</Text>
        <View style={styles.cardFooter}>
          <Text style={styles.cardPrice}>{product.price}₺</Text>
          <Text style={styles.cardRating}>⭐ {product.rating}</Text>
          <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(product)}>
            <Text style={styles.addBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

// ── Ana Ekran ────────────────────────────────────────
export default function HomeScreen() {
  const [activeCat, setActiveCat] = useState<Category>('tumu');
  const [search, setSearch] = useState('');
  const router = useRouter();
  const { width } = useWindowDimensions();

  // Responsive card width: 2-column grid with gap
  const gridGap = 12;
  const gridPadding = Spacing.md * 2;
  const cardWidth = (width - gridPadding - gridGap) / 2;

  const categories: Category[] = ['tumu', 'espresso', 'soguk', 'filtre', 'mesrubat', 'klasik', 'tatli', 'ekstra', 'cekirdek'];

  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCat === 'tumu' || p.category === activeCat;
    const matchSearch = search.length === 0 || p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const popular = PRODUCTS.filter(p => p.rating >= 4.8).slice(0, 6);
  // Responsive popular card width
  const popularCardWidth = width < 380 ? 160 : 180;

  return (
    <SafeAreaView style={styles.safe}>
      <NavBar />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* HERO */}
        <View style={styles.hero}>
          <Text style={styles.heroTag}>IEÜ Kampüs Kafesi</Text>
          <Text style={[styles.heroTitle, { fontSize: width < 380 ? 28 : 34 }]}>
            Niki the <Text style={styles.heroGold}>Cat Cafe</Text>
          </Text>
          <Text style={styles.heroSub}>Okul içinde en taze kahve deneyimi • Özel çekirdekler</Text>
          <View style={styles.heroBtns}>
            <TouchableOpacity style={styles.heroPrimary} onPress={() => router.push('/menu')}>
              <Text style={styles.heroPrimaryText}>Menüyü Gör →</Text>
            </TouchableOpacity>
            <View style={styles.heroStat}><Text style={styles.heroStatText}>Hızlı Teslimat</Text></View>
            <View style={styles.heroStat}><Text style={styles.heroStatText}>Okul İçi</Text></View>
          </View>
        </View>

        {/* KATEGORİ TABS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.catScrollOuter}
          contentContainerStyle={styles.catScroll}
        >
          {categories.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[styles.catTab, activeCat === cat && styles.catTabActive]}
              onPress={() => setActiveCat(cat)}
            >
              <Text style={[styles.catTabText, activeCat === cat && styles.catTabTextActive]}>
                {CATEGORY_LABELS[cat]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ARAMA */}
        <View style={styles.searchWrap}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Ürün ara... (latte, brownie, cold brew)"
            placeholderTextColor={Colors.muted}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* POPÜLER ÜRÜNLER (sadece arama yoksa) */}
        {search.length === 0 && activeCat === 'tumu' && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Popüler Ürünler</Text>
              <TouchableOpacity onPress={() => router.push('/menu')}>
                <Text style={styles.seeAll}>Tümünü Gör →</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={popular}
              horizontal
              keyExtractor={i => String(i.id)}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: Spacing.md, gap: 12 }}
              renderItem={({ item }) => (
                <View style={{ width: popularCardWidth }}>
                  <ProductCard product={item} />
                </View>
              )}
            />
          </>
        )}

        {/* ANA GRID */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {activeCat === 'tumu' ? 'Tüm Ürünler' : CATEGORY_LABELS[activeCat]}
          </Text>
          <Text style={styles.resultCount}>{filtered.length} ürün</Text>
        </View>

        <View style={[styles.grid, { gap: gridGap }]}>
          {filtered.map(p => (
            <View key={p.id} style={{ width: cardWidth }}>
              <ProductCard product={p} />
            </View>
          ))}
        </View>

        {/* BİLGİ BANDI */}
        <View style={styles.infoBand}>
          <Text style={styles.infoItem}>Taze Çekilmiş Çekirdek</Text>
          <Text style={styles.infoItem}>IEÜ Kampüs İçi</Text>
        </View>
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  // NAV
  navbar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, backgroundColor: Colors.bg2, borderBottomWidth: 1, borderBottomColor: Colors.border },
  navLogo: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  navLogoImg: { width: 44, height: 44, borderRadius: 8, backgroundColor: '#fff', padding: 3 },
  navLogoTexts: { gap: 1 },
  navLogoText: { fontFamily: 'serif', fontSize: 20, fontWeight: '700', color: Colors.cream, letterSpacing: 1 },
  navLogoGold: { color: Colors.gold },
  navSubText: { fontSize: 11, color: Colors.muted },
  cartBtn: { padding: 8, position: 'relative' },
  badge: { position: 'absolute', top: 2, right: 2, backgroundColor: Colors.gold, borderRadius: 10, minWidth: 18, height: 18, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
  badgeText: { color: '#000', fontSize: 10, fontWeight: '700' },
  // HERO
  hero: { padding: Spacing.lg, backgroundColor: Colors.bg, borderBottomWidth: 1, borderBottomColor: Colors.border },
  heroTag: { fontSize: 12, color: Colors.gold, fontWeight: '600', marginBottom: 8 },
  heroTitle: { fontFamily: 'serif', fontWeight: '900', color: Colors.cream, marginBottom: 8 },
  heroGold: { color: Colors.gold },
  heroSub: { fontSize: 13, color: Colors.muted, marginBottom: 16, lineHeight: 20 },
  heroBtns: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' },
  heroPrimary: { backgroundColor: Colors.gold, paddingHorizontal: 20, paddingVertical: 10, borderRadius: Radius.full },
  heroPrimaryText: { color: '#000', fontWeight: '700', fontSize: 14 },
  heroStat: { backgroundColor: Colors.card, paddingHorizontal: 12, paddingVertical: 8, borderRadius: Radius.full, borderWidth: 1, borderColor: Colors.border },
  heroStatText: { color: Colors.muted, fontSize: 12 },
  // CATEGORY TABS
  catScrollOuter: { borderBottomWidth: 1, borderBottomColor: Colors.border, backgroundColor: Colors.bg2 },
  catScroll: { paddingVertical: 8, paddingHorizontal: 4, alignItems: 'center' },
  catTab: { paddingHorizontal: 16, paddingVertical: 8, marginHorizontal: 4, borderRadius: Radius.full, backgroundColor: 'transparent' },
  catTabActive: { backgroundColor: Colors.gold },
  catTabText: { fontSize: 13, color: Colors.muted, fontWeight: '600' },
  catTabTextActive: { color: '#000' },
  // SEARCH
  searchWrap: { flexDirection: 'row', alignItems: 'center', margin: Spacing.md, backgroundColor: Colors.card, borderRadius: Radius.md, paddingHorizontal: 12, borderWidth: 1, borderColor: Colors.border },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, height: 44, color: Colors.text, fontSize: 14 },
  // SECTIONS
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.md, paddingVertical: 8 },
  sectionTitle: { fontFamily: 'serif', fontSize: 20, color: Colors.cream, fontWeight: '700' },
  seeAll: { color: Colors.gold, fontSize: 13, fontWeight: '600' },
  resultCount: { color: Colors.muted, fontSize: 13 },
  // GRID
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: Spacing.md, paddingBottom: 8 },
  // CARD
  card: { backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden' },
  cardImgWrap: { position: 'relative' },
  cardImg: { width: '100%' },
  favBtn: { position: 'absolute', top: 8, right: 8, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 20, width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  cardBody: { padding: 10 },
  cardName: { color: Colors.cream, fontSize: 13, fontWeight: '700', marginBottom: 2 },
  cardDesc: { color: Colors.muted, fontSize: 11, marginBottom: 8 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cardPrice: { color: Colors.gold, fontSize: 13, fontWeight: '700', flex: 1 },
  cardRating: { color: Colors.muted, fontSize: 11 },
  addBtn: { backgroundColor: Colors.gold, borderRadius: Radius.full, width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  addBtnText: { color: '#000', fontSize: 18, fontWeight: '700', lineHeight: 22 },
  // INFO BAND
  infoBand: { backgroundColor: Colors.gold, padding: Spacing.md, flexDirection: 'row', justifyContent: 'center', gap: 24, flexWrap: 'wrap', marginTop: 8 },
  infoItem: { color: '#000', fontWeight: '700', fontSize: 13 },
});
