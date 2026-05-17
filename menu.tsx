// =====================================================
// menu.tsx — Menü Sayfası
// MBP214 React Native — Nur Mina Özekes 20232425060
// =====================================================

import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Image, TextInput, SafeAreaView, useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { PRODUCTS, CATEGORY_LABELS, Category, Product } from '@/data/products';
import { useApp } from '@/context/AppContext';

function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, toggleFavorite, favorites } = useApp();
  const isFav = favorites.includes(product.id);
  const { width } = useWindowDimensions();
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
        <View style={styles.catBadge}>
          <Text style={styles.catBadgeText}>{CATEGORY_LABELS[product.category]}</Text>
        </View>
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.cardName} numberOfLines={1}>{product.name}</Text>
        <Text style={styles.cardDesc} numberOfLines={2}>{product.description}</Text>
        <View style={styles.cardFooter}>
          <Text style={styles.cardPrice}>{product.price}₺</Text>
          <Text style={styles.cardRating}>⭐ {product.rating} ({product.reviewCount})</Text>
          <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(product)}>
            <Text style={styles.addBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function MenuScreen() {
  const [activeCat, setActiveCat] = useState<Category>('tumu');
  const [search, setSearch] = useState('');
  const { width } = useWindowDimensions();

  const gridGap = 12;
  const gridPadding = Spacing.md * 2;
  const cardWidth = (width - gridPadding - gridGap) / 2;

  const categories: Category[] = ['tumu', 'espresso', 'soguk', 'filtre', 'mesrubat', 'klasik', 'tatli', 'ekstra', 'cekirdek'];

  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCat === 'tumu' || p.category === activeCat;
    const matchSearch = search.length === 0 ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <SafeAreaView style={styles.safe}>
      {/* Başlık */}
      <View style={styles.header}>
        <Text style={styles.pageTitle}>Menü</Text>
        <Text style={styles.pageSub}>İzmir Ekonomi Üniversitesi'nin gözdesi Niki the Cat Cafe</Text>
      </View>

      {/* Arama */}
      <View style={styles.searchWrap}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Ürün ara... (latte, brownie, cold brew)"
          placeholderTextColor={Colors.muted}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Text style={{ color: Colors.muted, fontSize: 16 }}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Kategoriler */}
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

      {/* Sonuç sayısı */}
      <View style={styles.resultBar}>
        <Text style={styles.catTitle}>
          {activeCat === 'tumu' ? 'Tüm Menü' : CATEGORY_LABELS[activeCat]}
        </Text>
        <Text style={styles.resultCount}>{filtered.length} ürün</Text>
      </View>

      {/* Grid */}
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={[styles.grid, { gap: gridGap }]}>
          {filtered.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>Ürün bulunamadı</Text>
            </View>
          ) : (
            filtered.map(p => (
              <View key={p.id} style={{ width: cardWidth }}>
                <ProductCard product={p} />
              </View>
            ))
          )}
        </View>
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  header: { padding: Spacing.md, paddingBottom: 8, backgroundColor: Colors.bg2, borderBottomWidth: 1, borderBottomColor: Colors.border },
  pageTitle: { fontFamily: 'serif', fontSize: 28, fontWeight: '900', color: Colors.cream },
  pageSub: { fontSize: 12, color: Colors.muted, marginTop: 4 },
  searchWrap: { flexDirection: 'row', alignItems: 'center', margin: Spacing.md, marginBottom: 8, backgroundColor: Colors.card, borderRadius: Radius.md, paddingHorizontal: 12, borderWidth: 1, borderColor: Colors.border },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, height: 44, color: Colors.text, fontSize: 14 },
  catScrollOuter: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  catScroll: { paddingVertical: 8, paddingHorizontal: 4, alignItems: 'center' },
  catTab: { paddingHorizontal: 16, paddingVertical: 8, marginHorizontal: 4, borderRadius: Radius.full },
  catTabActive: { backgroundColor: Colors.gold },
  catTabText: { fontSize: 13, color: Colors.muted, fontWeight: '600' },
  catTabTextActive: { color: '#000' },
  resultBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.md, paddingVertical: 10 },
  catTitle: { fontFamily: 'serif', fontSize: 18, color: Colors.cream, fontWeight: '700' },
  resultCount: { color: Colors.muted, fontSize: 13 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: Spacing.md },
  empty: { width: '100%', alignItems: 'center', paddingVertical: 60, gap: 12 },
  emptyText: { color: Colors.muted, fontSize: 16 },
  card: { backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden' },
  cardImgWrap: { position: 'relative' },
  cardImg: { width: '100%' },
  favBtn: { position: 'absolute', top: 8, right: 8, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 20, width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  catBadge: { position: 'absolute', bottom: 8, left: 8, backgroundColor: 'rgba(0,0,0,0.7)', borderRadius: 100, paddingHorizontal: 8, paddingVertical: 2 },
  catBadgeText: { color: Colors.gold, fontSize: 10, fontWeight: '700' },
  cardBody: { padding: 10 },
  cardName: { color: Colors.cream, fontSize: 13, fontWeight: '700', marginBottom: 2 },
  cardDesc: { color: Colors.muted, fontSize: 11, marginBottom: 8, lineHeight: 16 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cardPrice: { color: Colors.gold, fontSize: 14, fontWeight: '700', flex: 1 },
  cardRating: { color: Colors.muted, fontSize: 10 },
  addBtn: { backgroundColor: Colors.gold, borderRadius: Radius.full, width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  addBtnText: { color: '#000', fontSize: 18, fontWeight: '700', lineHeight: 22 },
});
