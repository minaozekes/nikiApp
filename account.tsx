// =====================================================
// account.tsx — Hesabım (Giriş / Kayıt / Profil)
// MBP214 React Native — Nur Mina Özekes 20232425060
// =====================================================

import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  TextInput, SafeAreaView, Alert, Image,
} from 'react-native';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { PRODUCTS } from '@/data/products';
import { Role, ROLE_LABELS } from '@/data/users';

type AuthTab = 'login' | 'register';
type AccountTab = 'siparisler' | 'favoriler' | 'profil';

const REGISTER_ROLES: { value: Role; label: string; icon: string }[] = [
  { value: 'ogrenci',    label: 'Öğrenci',         icon: '🎓' },
  { value: 'akademisyen',label: 'Akademik Personel',icon: '👩‍🏫' },
  { value: 'idari',      label: 'İdari Personel',   icon: '🏢' },
  { value: 'admin',      label: 'Admin',             icon: '⚙️' },
];

// ── Giriş/Kayıt Formu ────────────────────────────────
function AuthForm() {
  const { login, register } = useApp();
  const [tab, setTab]         = useState<AuthTab>('login');
  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');
  const [name, setName]       = useState('');
  const [role, setRole]       = useState<Role>('ogrenci');
  const [loading, setLoading] = useState(false);

  function handleSubmit() {
    setLoading(true);
    let result;
    if (tab === 'login') {
      result = login(email.trim(), password);
    } else {
      if (!name.trim()) {
        Alert.alert('Hata', 'Ad Soyad zorunludur.');
        setLoading(false);
        return;
      }
      result = register(name.trim(), email.trim(), password, role);
    }
    setLoading(false);
    if (!result.success) Alert.alert('Hata', result.message);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.authScroll} keyboardShouldPersistTaps="handled">
        {/* Logo + Başlık */}
        <View style={styles.authHeader}>
          <Image
            source={require('@/assets/images/logo.png')}
            style={styles.authLogoImg}
            resizeMode="contain"
          />
          <Text style={styles.authLogo}>
            Niki the <Text style={{ color: Colors.gold }}>Cat Cafe</Text>
          </Text>
          <Text style={styles.authSub}>IEÜ Kampüs Kafesi</Text>
        </View>

        {/* Sekmeler */}
        <View style={styles.authTabs}>
          {(['login', 'register'] as AuthTab[]).map(t => (
            <TouchableOpacity
              key={t}
              style={[styles.authTab, tab === t && styles.authTabActive]}
              onPress={() => setTab(t)}
            >
              <Text style={[styles.authTabText, tab === t && styles.authTabTextActive]}>
                {t === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Kayıt: Ad Soyad */}
        {tab === 'register' && (
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Ad Soyad</Text>
            <TextInput
              style={styles.formInput}
              placeholder="Ad Soyad"
              placeholderTextColor={Colors.muted}
              value={name}
              onChangeText={setName}
            />
          </View>
        )}

        {/* E-posta */}
        <View style={styles.formGroup}>
          <Text style={styles.formLabel}>E-posta</Text>
          <TextInput
            style={styles.formInput}
            placeholder="ornek@ieu.edu.tr"
            placeholderTextColor={Colors.muted}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        {/* Şifre */}
        <View style={styles.formGroup}>
          <Text style={styles.formLabel}>Şifre</Text>
          <TextInput
            style={styles.formInput}
            placeholder="••••••••"
            placeholderTextColor={Colors.muted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        {/* Kayıt: Rol Seçimi */}
        {tab === 'register' && (
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Rolünüz</Text>
            <View style={styles.roleGrid}>
              {REGISTER_ROLES.map(r => (
                <TouchableOpacity
                  key={r.value}
                  style={[styles.roleCard, role === r.value && styles.roleCardActive]}
                  onPress={() => setRole(r.value)}
                >
                  <Text style={styles.roleIcon}>{r.icon}</Text>
                  <Text style={[styles.roleLabel, role === r.value && styles.roleLabelActive]}>
                    {r.label}
                  </Text>
                  {role === r.value && (
                    <View style={styles.roleCheck}>
                      <Text style={{ fontSize: 10, color: '#000', fontWeight: '700' }}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Gönder */}
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={loading}>
          <Text style={styles.submitBtnText}>
            {loading ? 'Yükleniyor...' : tab === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// ── Profil Ekranı ────────────────────────────────────
function ProfileScreen() {
  const { currentUser, logout, orders, favorites } = useApp();
  const [tab, setTab] = useState<AccountTab>('siparisler');

  if (!currentUser) return null;

  const myOrders   = orders.filter(o => o.userId === currentUser.id);
  const favProducts = PRODUCTS.filter(p => favorites.includes(p.id));

  const STATUS_LABEL: Record<string, string> = {
    bekliyor:    '🟡 Bekliyor',
    hazirlaniyor:'🟠 Hazırlanıyor',
    hazir:       '🟢 Hazır',
    tamamlandi:  '✅ Tamamlandı',
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Profil Banner */}
      <View style={styles.profileBanner}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{currentUser.name.charAt(0)}</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{currentUser.name}</Text>
          <Text style={styles.profileEmail}>{currentUser.email}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleBadgeText}>{ROLE_LABELS[currentUser.role]}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() =>
          Alert.alert('Çıkış', 'Hesaptan çıkılsın mı?', [
            { text: 'Vazgeç', style: 'cancel' },
            { text: 'Çıkış', style: 'destructive', onPress: logout },
          ])
        }>
          <Text style={{ fontSize: 22 }}>🚪</Text>
        </TouchableOpacity>
      </View>

      {/* İstatistikler */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statVal}>{myOrders.length}</Text>
          <Text style={styles.statLbl}>Sipariş</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statVal}>{currentUser.totalSpent}₺</Text>
          <Text style={styles.statLbl}>Toplam</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statVal}>{favorites.length}</Text>
          <Text style={styles.statLbl}>Favori</Text>
        </View>
      </View>

      {/* Sekmeler */}
      <View style={styles.tabRow}>
        {(['siparisler', 'favoriler', 'profil'] as AccountTab[]).map(t => (
          <TouchableOpacity
            key={t}
            style={[styles.tabBtn, tab === t && styles.tabBtnActive]}
            onPress={() => setTab(t)}
          >
            <Text style={[styles.tabBtnText, tab === t && styles.tabBtnTextActive]}>
              {t === 'siparisler' ? 'Siparişlerim' : t === 'favoriler' ? 'Favorilerim' : 'Profilim'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Siparişlerim */}
        {tab === 'siparisler' && (
          <View style={{ padding: Spacing.md, gap: 12 }}>
            {myOrders.length === 0 && (
              <Text style={styles.emptyText}>Henüz siparişiniz yok.</Text>
            )}
            {myOrders.map(o => (
              <View key={o.id} style={styles.orderCard}>
                <View style={styles.orderHeader}>
                  <Text style={styles.orderId}>Sipariş #{o.id}</Text>
                  <Text style={styles.orderStatus}>{STATUS_LABEL[o.status] ?? o.status}</Text>
                </View>
                {o.items.map((i, idx) => (
                  <Text key={idx} style={styles.orderItem}>
                    • {i.name} x{i.qty} — {i.price * i.qty}₺
                  </Text>
                ))}
                <View style={styles.orderFooter}>
                  <Text style={styles.orderDate}>
                    {new Date(o.date).toLocaleDateString('tr-TR')}
                  </Text>
                  <Text style={styles.orderTotal}>Toplam: {o.total}₺</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Favorilerim */}
        {tab === 'favoriler' && (
          <View style={{ padding: Spacing.md, gap: 12 }}>
            {favProducts.length === 0 && (
              <Text style={styles.emptyText}>Henüz favori eklemediniz.</Text>
            )}
            {favProducts.map(p => (
              <View key={p.id} style={styles.favCard}>
                <Image source={{ uri: p.image }} style={styles.favImg} resizeMode="cover" />
                <View style={styles.favInfo}>
                  <Text style={styles.favName}>{p.name}</Text>
                  <Text style={styles.favDesc} numberOfLines={1}>{p.description}</Text>
                  <Text style={styles.favPrice}>{p.price}₺</Text>
                </View>
                <Text style={{ fontSize: 20 }}>❤️</Text>
              </View>
            ))}
          </View>
        )}

        {/* Profilim */}
        {tab === 'profil' && (
          <View style={{ padding: Spacing.md, gap: 16 }}>
            {[
              { label: 'Ad Soyad', val: currentUser.name },
              { label: 'E-posta',  val: currentUser.email },
              { label: 'Rol',      val: ROLE_LABELS[currentUser.role] },
            ].map(f => (
              <View key={f.label} style={styles.profileField}>
                <Text style={styles.fieldLabel}>{f.label}</Text>
                <Text style={styles.fieldVal}>{f.val}</Text>
              </View>
            ))}
          </View>
        )}
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

export default function AccountScreen() {
  const { currentUser } = useApp();
  return currentUser ? <ProfileScreen /> : <AuthForm />;
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },

  // ── AUTH ─────────────────────────────────────────
  authScroll: { padding: Spacing.lg, gap: 16 },
  authHeader: {
    alignItems: 'center', backgroundColor: Colors.bg2,
    padding: Spacing.lg, borderRadius: Radius.lg, marginBottom: 4, gap: 8,
  },
  authLogoImg: { width: 90, height: 90, borderRadius: 12, marginBottom: 4, backgroundColor: '#fff', padding: 8 },
  authLogo:    { fontFamily: 'serif', fontSize: 26, color: Colors.cream, fontWeight: '700' },
  authSub:     { color: Colors.muted, fontSize: 13 },

  authTabs:         { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: Colors.border },
  authTab:          { flex: 1, padding: 14, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  authTabActive:    { borderBottomColor: Colors.gold },
  authTabText:      { fontSize: 14, fontWeight: '600', color: Colors.muted },
  authTabTextActive:{ color: Colors.gold },

  formGroup: { gap: 6 },
  formLabel: { color: Colors.muted, fontSize: 13, fontWeight: '600' },
  formInput: {
    backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.border,
    borderRadius: Radius.md, padding: 12, color: Colors.text, fontSize: 14,
  },

  // ── ROL SEÇİMİ ───────────────────────────────────
  roleGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  roleCard: {
    flex: 1, minWidth: '45%', alignItems: 'center', gap: 6,
    backgroundColor: Colors.card, borderWidth: 1.5, borderColor: Colors.border,
    borderRadius: Radius.md, padding: 14, position: 'relative',
  },
  roleCardActive:  { borderColor: Colors.gold, backgroundColor: 'rgba(212,175,55,0.08)' },
  roleIcon:        { fontSize: 26 },
  roleLabel:       { color: Colors.muted, fontSize: 12, fontWeight: '600', textAlign: 'center' },
  roleLabelActive: { color: Colors.gold },
  roleCheck: {
    position: 'absolute', top: 6, right: 6,
    backgroundColor: Colors.gold, borderRadius: 10,
    width: 18, height: 18, alignItems: 'center', justifyContent: 'center',
  },

  submitBtn:     { backgroundColor: Colors.gold, borderRadius: Radius.full, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  submitBtnText: { color: '#000', fontSize: 15, fontWeight: '700' },

  // ── PROFİL ───────────────────────────────────────
  profileBanner: {
    flexDirection: 'row', alignItems: 'center', padding: Spacing.md, gap: 12,
    borderBottomWidth: 1, borderBottomColor: Colors.border, backgroundColor: Colors.bg2,
  },
  avatar:      { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.gold, alignItems: 'center', justifyContent: 'center' },
  avatarText:  { color: '#000', fontSize: 24, fontWeight: '700' },
  profileInfo: { flex: 1, gap: 2 },
  profileName: { color: Colors.cream, fontSize: 16, fontWeight: '700' },
  profileEmail:{ color: Colors.muted, fontSize: 12 },
  roleBadge:   { backgroundColor: Colors.border, borderRadius: Radius.full, paddingHorizontal: 8, paddingVertical: 2, alignSelf: 'flex-start', marginTop: 2 },
  roleBadgeText:{ color: Colors.gold, fontSize: 11, fontWeight: '700' },

  statsRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: Colors.border },
  statBox:  { flex: 1, alignItems: 'center', paddingVertical: 14, borderRightWidth: 1, borderRightColor: Colors.border },
  statVal:  { color: Colors.cream, fontSize: 20, fontWeight: '700', fontFamily: 'serif' },
  statLbl:  { color: Colors.muted, fontSize: 11, marginTop: 2 },

  tabRow:          { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: Colors.border },
  tabBtn:          { flex: 1, paddingVertical: 12, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabBtnActive:    { borderBottomColor: Colors.gold },
  tabBtnText:      { fontSize: 13, fontWeight: '600', color: Colors.muted },
  tabBtnTextActive:{ color: Colors.gold },

  emptyText: { color: Colors.muted, fontSize: 14, textAlign: 'center', paddingVertical: 32 },

  orderCard:   { backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: Spacing.md, gap: 8 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  orderId:     { color: Colors.cream, fontSize: 14, fontWeight: '700' },
  orderStatus: { color: Colors.muted, fontSize: 12 },
  orderItem:   { color: Colors.muted, fontSize: 13 },
  orderFooter: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: Colors.border, paddingTop: 8 },
  orderDate:   { color: Colors.muted, fontSize: 12 },
  orderTotal:  { color: Colors.gold, fontSize: 13, fontWeight: '700' },

  favCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: 10 },
  favImg:  { width: 60, height: 60, borderRadius: Radius.sm },
  favInfo: { flex: 1, gap: 3 },
  favName: { color: Colors.cream, fontSize: 14, fontWeight: '700' },
  favDesc: { color: Colors.muted, fontSize: 11 },
  favPrice:{ color: Colors.gold, fontSize: 13, fontWeight: '700' },

  profileField: { backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: Spacing.md },
  fieldLabel:   { color: Colors.muted, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 },
  fieldVal:     { color: Colors.cream, fontSize: 15, fontWeight: '600' },
});
