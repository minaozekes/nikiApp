// =====================================================
// sepet.tsx — Sepet Sayfası
// MBP214 React Native — Nur Mina Özekes 20232425060
// =====================================================

import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Image, SafeAreaView, Alert,
} from 'react-native';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function SepetScreen() {
  const { cart, removeFromCart, updateQty, cartTotal, cartCount, clearCart, placeOrder, currentUser } = useApp();
  const [siparisTamam, setSiparisTamam] = useState(false);

  function handleSiparis() {
    if (!currentUser) {
      Alert.alert('Giriş Gerekli', 'Sipariş vermek için giriş yapmalısınız.', [{ text: 'Tamam' }]);
      return;
    }
    const ok = placeOrder();
    if (ok) setSiparisTamam(true);
  }

  if (siparisTamam) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.successWrap}>
          <Text style={{ fontSize: 72 }}>✅</Text>
          <Text style={styles.successTitle}>Sipariş Alındı!</Text>
          <Text style={styles.successSub}>Siparişiniz hazırlanıyor, bekleyin lütfen ☕</Text>
          <TouchableOpacity style={styles.successBtn} onPress={() => setSiparisTamam(false)}>
            <Text style={styles.successBtnText}>Yeni Sipariş Ver</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (cart.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.pageTitle}>Sepetim</Text>
        </View>
        <View style={styles.emptyWrap}>
          <Text style={{ fontSize: 64 }}>🛒</Text>
          <Text style={styles.emptyTitle}>Sepetiniz Boş</Text>
          <Text style={styles.emptySub}>Menüden ürün ekleyerek başlayın</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.pageTitle}>Sepetim</Text>
        <Text style={styles.cartCount}>{cartCount} ürün</Text>
        <TouchableOpacity onPress={() => Alert.alert('Sepeti Temizle', 'Tüm ürünler kaldırılsın mı?', [
          { text: 'Vazgeç', style: 'cancel' },
          { text: 'Temizle', style: 'destructive', onPress: clearCart },
        ])}>
          <Text style={styles.clearBtn}>Temizle</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {cart.map(item => (
          <View key={item.id} style={styles.cartItem}>
            <Image source={{ uri: item.image }} style={styles.itemImg} resizeMode="cover" />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.itemPrice}>{item.price}₺</Text>
            </View>
            <View style={styles.qtyRow}>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(item.id, -1)}>
                <Text style={styles.qtyBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.qtyVal}>{item.qty}</Text>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(item.id, 1)}>
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => removeFromCart(item.id)} style={{ marginLeft: 8 }}>
                <Text style={{ color: Colors.red, fontSize: 18 }}>🗑</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.itemTotal}>{item.price * item.qty}₺</Text>
          </View>
        ))}
        <View style={{ height: 24 }} />
      </ScrollView>

      {/* Alt Özet */}
      <View style={styles.summary}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Ara Toplam</Text>
          <Text style={styles.summaryVal}>{cartTotal}₺</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Teslimat</Text>
          <Text style={[styles.summaryVal, { color: Colors.green }]}>Ücretsiz</Text>
        </View>
        <View style={[styles.summaryRow, styles.summaryTotal]}>
          <Text style={styles.totalLabel}>Toplam</Text>
          <Text style={styles.totalVal}>{cartTotal}₺</Text>
        </View>
        <TouchableOpacity style={styles.orderBtn} onPress={handleSiparis}>
          <Text style={styles.orderBtnText}>Sipariş Ver • {cartTotal}₺</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border, backgroundColor: Colors.bg2, gap: 8 },
  pageTitle: { fontFamily: 'serif', fontSize: 24, fontWeight: '900', color: Colors.cream, flex: 1 },
  cartCount: { color: Colors.muted, fontSize: 13 },
  clearBtn: { color: Colors.red, fontSize: 13, fontWeight: '600' },
  scroll: { flex: 1 },
  cartItem: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border, gap: 12 },
  itemImg: { width: 60, height: 60, borderRadius: Radius.sm },
  itemInfo: { flex: 1, gap: 4 },
  itemName: { color: Colors.cream, fontSize: 14, fontWeight: '600' },
  itemPrice: { color: Colors.muted, fontSize: 12 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: { backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.sm, width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  qtyBtnText: { color: Colors.cream, fontSize: 18, lineHeight: 22 },
  qtyVal: { color: Colors.cream, fontSize: 15, fontWeight: '700', minWidth: 20, textAlign: 'center' },
  itemTotal: { color: Colors.gold, fontSize: 14, fontWeight: '700', minWidth: 48, textAlign: 'right' },
  summary: { backgroundColor: Colors.bg2, borderTopWidth: 1, borderTopColor: Colors.border, padding: Spacing.md, gap: 10 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryLabel: { color: Colors.muted, fontSize: 14 },
  summaryVal: { color: Colors.cream, fontSize: 14, fontWeight: '600' },
  summaryTotal: { borderTopWidth: 1, borderTopColor: Colors.border, paddingTop: 10, marginTop: 2 },
  totalLabel: { color: Colors.cream, fontSize: 16, fontWeight: '700' },
  totalVal: { color: Colors.gold, fontSize: 18, fontWeight: '700' },
  orderBtn: { backgroundColor: Colors.gold, borderRadius: Radius.full, paddingVertical: 14, alignItems: 'center' },
  orderBtnText: { color: '#000', fontSize: 16, fontWeight: '700' },
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  emptyTitle: { fontFamily: 'serif', fontSize: 22, color: Colors.cream, fontWeight: '700' },
  emptySub: { color: Colors.muted, fontSize: 14 },
  successWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: Spacing.lg },
  successTitle: { fontFamily: 'serif', fontSize: 28, color: Colors.cream, fontWeight: '900' },
  successSub: { color: Colors.muted, fontSize: 15, textAlign: 'center' },
  successBtn: { backgroundColor: Colors.gold, paddingHorizontal: 32, paddingVertical: 14, borderRadius: Radius.full, marginTop: 8 },
  successBtnText: { color: '#000', fontSize: 15, fontWeight: '700' },
});
