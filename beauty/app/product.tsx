import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView, StatusBar
} from 'react-native';

export default function ProductDetailScreen() {
  const [activeTab, setActiveTab] = useState('Description');
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(false);
  const [selectedColor, setSelectedColor] = useState('Pink');
  const [selectedSize, setSelectedSize] = useState('30ml');

  const tabs = ['Description', 'How to Use', 'Reviews'];
  const colors = ['Pink', 'Nude', 'Red'];
  const sizes = ['15ml', '30ml', '50ml'];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff8f9" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn}>
          <Text style={styles.backIcon}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Product Detail</Text>
        <TouchableOpacity>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Text style={styles.productEmoji}>🌹</Text>
          <View style={styles.badgeNew}>
            <Text style={styles.badgeText}>NEW</Text>
          </View>
        </View>

        {/* Product Info */}
        <View style={styles.infoSection}>
          <View style={styles.nameRow}>
            <Text style={styles.productName}>Rose Glow Serum</Text>
            <TouchableOpacity onPress={() => setWishlist(!wishlist)}>
              <Text style={styles.wishlistIcon}>{wishlist ? '❤️' : '🤍'}</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.productPrice}>Rs. 899</Text>

          {/* Rating */}
          <View style={styles.ratingRow}>
            <Text style={styles.stars}>⭐⭐⭐⭐⭐</Text>
            <Text style={styles.ratingText}>4.8 (240 reviews)</Text>
          </View>

          {/* Tabs */}
          <View style={styles.tabRow}>
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, activeTab === tab && styles.activeTab]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Tab Content */}
          <View style={styles.tabContent}>
            {activeTab === 'Description' && (
              <Text style={styles.description}>
                A luxurious rose-infused serum that deeply hydrates and brightens your skin. 
                Packed with Vitamin C and hyaluronic acid to give you a radiant, youthful glow. 
                Suitable for all skin types. Dermatologist tested and cruelty-free. 🌿
              </Text>
            )}
            {activeTab === 'How to Use' && (
              <Text style={styles.description}>
                1. Cleanse your face thoroughly.{'\n'}
                2. Apply 2-3 drops of serum to your fingertips.{'\n'}
                3. Gently pat onto face and neck.{'\n'}
                4. Follow with your favorite moisturizer.{'\n'}
                5. Use morning and night for best results. ✨
              </Text>
            )}
            {activeTab === 'Reviews' && (
              <View>
                {['Lovely texture! My skin feels amazing 🌟', 'Best serum I\'ve tried. Worth every penny! 💕'].map((r, i) => (
                  <View key={i} style={styles.reviewCard}>
                    <Text style={styles.reviewName}>User {i + 1} ⭐⭐⭐⭐⭐</Text>
                    <Text style={styles.reviewText}>{r}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* Variations */}
          <Text style={styles.variationTitle}>Color</Text>
          <View style={styles.variationRow}>
            {colors.map((color) => (
              <TouchableOpacity
                key={color}
                style={[styles.varChip, selectedColor === color && styles.activeVarChip]}
                onPress={() => setSelectedColor(color)}
              >
                <Text style={[styles.varText, selectedColor === color && styles.activeVarText]}>{color}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.variationTitle}>Size</Text>
          <View style={styles.variationRow}>
            {sizes.map((size) => (
              <TouchableOpacity
                key={size}
                style={[styles.varChip, selectedSize === size && styles.activeVarChip]}
                onPress={() => setSelectedSize(size)}
              >
                <Text style={[styles.varText, selectedSize === size && styles.activeVarText]}>{size}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.buyNowBtn}>
          <Text style={styles.buyNowText}>Buy Now</Text>
        </TouchableOpacity>

        <View style={styles.quantityRow}>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity(Math.max(1, quantity - 1))}>
            <Text style={styles.qtyText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qtyCount}>{quantity}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity(quantity + 1)}>
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.cartBtn}>
          <Text style={styles.cartBtnText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff8f9' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 52,
    paddingBottom: 14,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f5e0e5',
  },
  backBtn: {},
  backIcon: { color: '#b5294e', fontWeight: '600', fontSize: 14 },
  headerTitle: { fontSize: 16, fontWeight: '700', color: '#333' },
  menuIcon: { fontSize: 22 },
  imageContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 20,
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#f5e8eb',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  productEmoji: { fontSize: 90 },
  badgeNew: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: '#b5294e',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  infoSection: { paddingHorizontal: 20, paddingTop: 16 },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  productName: { fontSize: 20, fontWeight: '800', color: '#2d2d2d' },
  wishlistIcon: { fontSize: 24 },
  productPrice: { fontSize: 18, color: '#b5294e', fontWeight: '700', marginBottom: 8 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 18, gap: 8 },
  stars: { fontSize: 14 },
  ratingText: { fontSize: 13, color: '#888' },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#f5e8eb',
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  tab: { flex: 1, paddingVertical: 9, borderRadius: 9, alignItems: 'center' },
  activeTab: { backgroundColor: '#b5294e' },
  tabText: { fontSize: 12, fontWeight: '600', color: '#b5294e' },
  activeTabText: { color: '#fff' },
  tabContent: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#f5e8eb',
  },
  description: { fontSize: 14, color: '#555', lineHeight: 22 },
  reviewCard: {
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f5e8eb',
  },
  reviewName: { fontWeight: '700', color: '#333', marginBottom: 4, fontSize: 13 },
  reviewText: { fontSize: 13, color: '#666' },
  variationTitle: { fontSize: 14, fontWeight: '700', color: '#333', marginBottom: 8 },
  variationRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  varChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#f0d8de',
    backgroundColor: '#fff',
  },
  activeVarChip: { backgroundColor: '#b5294e', borderColor: '#b5294e' },
  varText: { fontSize: 13, color: '#b5294e', fontWeight: '600' },
  activeVarText: { color: '#fff' },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#fff',
    padding: 16,
    paddingBottom: 28,
    borderTopWidth: 1,
    borderTopColor: '#f5e0e5',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 10,
  },
  buyNowBtn: {
    backgroundColor: '#f5e8eb',
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 14,
  },
  buyNowText: { color: '#b5294e', fontWeight: '700', fontSize: 13 },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5e8eb',
    borderRadius: 12,
    paddingHorizontal: 8,
    gap: 8,
  },
  qtyBtn: { padding: 10 },
  qtyText: { fontSize: 18, color: '#b5294e', fontWeight: '700' },
  qtyCount: { fontSize: 16, fontWeight: '700', color: '#333', minWidth: 20, textAlign: 'center' },
  cartBtn: {
    flex: 1,
    backgroundColor: '#b5294e',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    shadowColor: '#b5294e',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
  },
  cartBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});
