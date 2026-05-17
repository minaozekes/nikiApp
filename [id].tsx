// =====================================================
// product/[id].tsx — Ürün Detay Sayfası
// MBP214 React Native — Nur Mina Özekes 20232425060
// =====================================================

import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Image, SafeAreaView, Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { PRODUCTS, CATEGORY_LABELS } from '@/data/products';
import { useApp } from '@/context/AppContext';

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart, toggleFavorite, favorites, currentUser, reviews, addReview } = useApp();

  const product = PRODUCTS.find(p => p.id === Number(id));
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  if (!product) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: Colors.muted }}>Ürün bulunamadı.</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={{ color: Colors.gold, marginTop: 12 }}>← Geri Dön</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const isFav = favorites.includes(product.id);
  const productReviews = reviews.filter(r => r.productId === product.id && r.status === 'onaylandi');

  function handleAddReview() {
    if (!currentUser) { Alert.alert('Giriş Gerekli', 'Yorum yapmak için giriş yapmalısınız.'); return; }
    if (!reviewComment.trim()) { Alert.alert('Hata', 'Yorum boş olamaz.'); return; }
    const ok = addReview(product.id, reviewRating, reviewComment.trim());
    if (ok) {
      setReviewComment('');
      setShowReviewForm(false);
      Alert.alert('Teşekkürler!', 'Yorumunuz eklendi. 😊');
    } else {
      Alert.alert('Hata', 'Bu ürüne zaten yorum yaptınız.');
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Geri Butonu */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backBtnText}>← Geri</Text>
      </TouchableOpacity>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Görsel */}
        <View style={styles.imgWrap}>
          <Image source={{ uri: product.image }} style={styles.img} resizeMode="cover" />
          <TouchableOpacity style={styles.favBtn} onPress={() => toggleFavorite(product.id)}>
            <Text style={{ fontSize: 22 }}>{isFav ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* Başlık */}
          <View style={styles.titleRow}>
            <Text style={styles.catLabel}>{CATEGORY_LABELS[product.category]}</Text>
            <Text style={styles.rating}>⭐ {product.rating} ({product.reviewCount} yorum)</Text>
          </View>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.description}>{product.description}</Text>

          {/* Fiyat + Sepete Ekle */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>{product.price}₺</Text>
            <TouchableOpacity style={styles.addBtn} onPress={() => { addToCart(product); Alert.alert('✅', `${product.name} sepete eklendi!`); }}>
              <Text style={styles.addBtnText}>🛒 Sepete Ekle</Text>
            </TouchableOpacity>
          </View>

          {/* Yorumlar */}
          <Text style={styles.sectionTitle}>Yorumlar ({productReviews.length})</Text>

          {productReviews.length === 0 && (
            <Text style={styles.noReviews}>Henüz yorum yok. İlk yorumu siz yapın!</Text>
          )}

          {productReviews.map(r => (
            <View key={r.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <Text style={styles.reviewUser}>{r.userName}</Text>
                <Text style={styles.reviewRating}>{'⭐'.repeat(r.rating)}</Text>
              </View>
              <Text style={styles.reviewComment}>{r.comment}</Text>
              <Text style={styles.reviewDate}>{new Date(r.date).toLocaleDateString('tr-TR')}</Text>
            </View>
          ))}

          {/* Yorum Formu */}
          {!showReviewForm ? (
            <TouchableOpacity style={styles.addReviewBtn} onPress={() => setShowReviewForm(true)}>
              <Text style={styles.addReviewBtnText}>+ Yorum Yaz</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.reviewForm}>
              <Text style={styles.reviewFormTitle}>Yorumunuzu Yazın</Text>
              {/* Yıldız Seçimi */}
              <View style={styles.starRow}>
                {[1,2,3,4,5].map(s => (
                  <TouchableOpacity key={s} onPress={() => setReviewRating(s)}>
                    <Text style={{ fontSize: 28 }}>{s <= reviewRating ? '⭐' : '☆'}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              {/* Yorum Metni */}
              <View style={styles.commentInput}>
                <Text
                  style={{ color: reviewComment ? Colors.text : Colors.muted, fontSize: 14, minHeight: 60, padding: 0 }}
                  onPress={() => {}}
                >
                  {reviewComment || 'Düşüncelerinizi paylaşın...'}
                </Text>
              </View>
              {/* Basit input yerine buton bazlı - gerçek input */}
              <View style={{ gap: 8, marginTop: 8 }}>
                {['Harika bir ürün! Kesinlikle öneririm.', 'Çok lezzetliydi, tekrar alacağım.', 'Beklentimi karşıladı.', 'Biraz hayal kırıklığı yaşadım.'].map(s => (
                  <TouchableOpacity key={s} style={[styles.suggBtn, reviewComment === s && styles.suggBtnActive]} onPress={() => setReviewComment(s)}>
                    <Text style={[styles.suggBtnText, reviewComment === s && styles.suggBtnTextActive]}>{s}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <View style={styles.reviewFormBtns}>
                <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowReviewForm(false)}>
                  <Text style={styles.cancelBtnText}>Vazgeç</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.submitBtn} onPress={handleAddReview}>
                  <Text style={styles.submitBtnText}>Gönder</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
          <View style={{ height: 24 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  backBtn: { padding: Spacing.md, paddingBottom: 0 },
  backBtnText: { color: Colors.gold, fontSize: 15, fontWeight: '600' },
  imgWrap: { position: 'relative' },
  img: { width: '100%', height: 280 },
  favBtn: { position: 'absolute', top: 16, right: 16, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 24, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  content: { padding: Spacing.md },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  catLabel: { color: Colors.gold, fontSize: 12, fontWeight: '700', textTransform: 'uppercase' },
  rating: { color: Colors.muted, fontSize: 12 },
  productName: { fontFamily: 'serif', fontSize: 28, fontWeight: '900', color: Colors.cream, marginBottom: 8 },
  description: { color: Colors.muted, fontSize: 14, lineHeight: 22, marginBottom: 20 },
  priceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, padding: Spacing.md, backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border },
  price: { color: Colors.gold, fontSize: 26, fontWeight: '700', fontFamily: 'serif' },
  addBtn: { backgroundColor: Colors.gold, paddingHorizontal: 20, paddingVertical: 12, borderRadius: Radius.full },
  addBtnText: { color: '#000', fontWeight: '700', fontSize: 14 },
  sectionTitle: { fontFamily: 'serif', fontSize: 20, color: Colors.cream, fontWeight: '700', marginBottom: 12 },
  noReviews: { color: Colors.muted, fontSize: 14, marginBottom: 16 },
  reviewCard: { backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: Spacing.md, marginBottom: 10, gap: 6 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  reviewUser: { color: Colors.cream, fontWeight: '700', fontSize: 14 },
  reviewRating: { fontSize: 12 },
  reviewComment: { color: Colors.muted, fontSize: 13, lineHeight: 20 },
  reviewDate: { color: Colors.border, fontSize: 11 },
  addReviewBtn: { borderWidth: 1, borderColor: Colors.gold, borderRadius: Radius.full, paddingVertical: 12, alignItems: 'center', marginTop: 8 },
  addReviewBtnText: { color: Colors.gold, fontWeight: '700', fontSize: 14 },
  reviewForm: { backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: Spacing.md, gap: 12, marginTop: 8 },
  reviewFormTitle: { color: Colors.cream, fontSize: 16, fontWeight: '700' },
  starRow: { flexDirection: 'row', gap: 8 },
  commentInput: { backgroundColor: Colors.bg, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: 12, minHeight: 80 },
  suggBtn: { borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.sm, padding: 10 },
  suggBtnActive: { borderColor: Colors.gold, backgroundColor: 'rgba(201,168,76,0.1)' },
  suggBtnText: { color: Colors.muted, fontSize: 13 },
  suggBtnTextActive: { color: Colors.gold },
  reviewFormBtns: { flexDirection: 'row', gap: 10 },
  cancelBtn: { flex: 1, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.full, paddingVertical: 12, alignItems: 'center' },
  cancelBtnText: { color: Colors.muted, fontWeight: '600' },
  submitBtn: { flex: 1, backgroundColor: Colors.gold, borderRadius: Radius.full, paddingVertical: 12, alignItems: 'center' },
  submitBtnText: { color: '#000', fontWeight: '700' },
});
