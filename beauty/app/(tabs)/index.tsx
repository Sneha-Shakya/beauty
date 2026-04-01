import React, { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet,
  ScrollView, StatusBar, Pressable, Image
} from 'react-native';
import { router } from 'expo-router';
import { useCart } from '../../context/CartContext';

const categories = ['Skincare', 'Makeup', 'Haircare', 'Fragrance', 'Bath & Body', 'Beauty Tools'];

const products = [
  { id: '1', name: 'Hair Growth Serum', price: 1500, image: { uri: 'https://img.drz.lazcdn.com/static/np/p/7ae7a68d0db40c4fb1c46b4377e34a87.jpg_400x400q75.avif' } },
  { id: '2', name: 'Matte Lipstick', price: 799, image: { uri: 'https://d2wfc4v12a2zxr.cloudfront.net/resized/medium/products/main_skin1004-madagascar-centella-ampoule-100ml_1691304152.webp' } },
  { id: '3', name: 'Wet and Wild Foundation', price: 1699, image: { uri: 'https://d2wfc4v12a2zxr.cloudfront.net/resized/medium/products/main_wet-n-wild-foundation-matte_1727243785.webp' } },
  { id: '4', name: 'Vitamin C Serum', price: 520, image: { uri: 'https://img.drz.lazcdn.com/g/kf/Se66bb0b6ab3c409f98a58bf387eeb4e60.jpg_400x400q75.avif' } },
  { id: '5', name: 'Moisturizing Cream', price: 965,  image: { uri: 'https://d2wfc4v12a2zxr.cloudfront.net/resized/medium/products/main_cetaphil-moisturising-cream-for-face-bodydry-to-normalsensitive-skin_1735622656.webp' } },
  { id: '6', name: 'Lip Gloss', price: 599, image: { uri: 'https://d2wfc4v12a2zxr.cloudfront.net/resized/medium/products/main_renee-see-me-shine-lip-gloss-25ml_1726551445.webp' } },
];

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState('Skincare');
  const { addToCart, cartCount } = useCart();

  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      emoji: item.emoji,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff8f9" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => console.log('menu')}>
          <Text style={styles.menuIcon}>☰</Text>
        </Pressable>
        <Text style={styles.logo}>Glam Beauty ✨</Text>
        <Pressable onPress={() => router.push('/(tabs)/cart')} style={styles.cartIconWrapper}>
          <Text style={styles.cartIcon}>🛒</Text>
          {cartCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </View>
          )}
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

        {/* Welcome */}
        <Text style={styles.welcome}>Welcome, Sneha! 👋</Text>

        {/* Search */}
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for products..."
            placeholderTextColor="#bbb"
          />
        </View>

        {/* Banner */}
        <View style={styles.banner}>
          <View>
            <Text style={styles.bannerTag}>🔥 Flash Sale</Text>
            <Text style={styles.bannerTitle}>Up to 40% OFF{'\n'}New Arrivals!</Text>
            <Pressable style={styles.shopNowBtn} onPress={() => router.push('/(tabs)/cart')}>
              <Text style={styles.shopNowText}>Shop Now →</Text>
            </Pressable>
          </View>
          <Text style={styles.bannerEmoji}>🛍️</Text>
        </View>

        {/* Categories */}
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          keyboardShouldPersistTaps="handled"
        >
          {categories.map((cat) => (
            <Pressable
              key={cat}
              style={[styles.categoryChip, selectedCategory === cat && styles.activeCategoryChip]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text style={[styles.categoryText, selectedCategory === cat && styles.activeCategoryText]}>
                {cat}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Popular Products */}
        <Text style={styles.sectionTitle}>Popular Products</Text>
        <View style={styles.productGrid}>
          {products.map((item) => (
            <View key={item.id} style={styles.productCard}>
              <Pressable onPress={() => router.push('/product')}>
                <Image source={item.image} style={styles.productImage} />
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productPrice}>Rs. {item.price.toLocaleString()}</Text>
              </Pressable>
              <Pressable style={styles.addBtn} onPress={() => handleAddToCart(item)}>
                <Text style={styles.addBtnText}>+ Add to Cart</Text>
              </Pressable>
            </View>
          ))}
        </View>

        {/* Go to Cart Button */}
        {cartCount > 0 && (
          <Pressable style={styles.goToCartBtn} onPress={() => router.push('/(tabs)/cart')}>
            <Text style={styles.goToCartText}>🛒 Go to Cart ({cartCount} items)</Text>
          </Pressable>
        )}

        <View style={{ height: 80 }} />
      </ScrollView>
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
  menuIcon: { fontSize: 22 },
  logo: { fontSize: 18, fontWeight: '800', color: '#b5294e', letterSpacing: 0.5 },
  cartIconWrapper: { position: 'relative' },
  cartIcon: { fontSize: 24 },
  cartBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#7A2F6F',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  welcome: { fontSize: 16, fontWeight: '600', color: '#444', marginHorizontal: 20, marginTop: 16, marginBottom: 10 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    marginHorizontal: 20,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f0d8de',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: '#333' },
  banner: {
    backgroundColor: '#B06C9B',
    marginHorizontal: 20,
    borderRadius: 18,
    padding: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#B06C9B',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  bannerTag: { color: '#ffd6e0', fontSize: 12, fontWeight: '600', marginBottom: 6 },
  bannerTitle: { color: '#fff', fontSize: 20, fontWeight: '800', lineHeight: 26, marginBottom: 12 },
  shopNowBtn: { backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, alignSelf: 'flex-start' },
  shopNowText: { color: '#B06C9B', fontWeight: '700', fontSize: 13 },
  bannerEmoji: { fontSize: 52 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#2d2d2d', marginHorizontal: 20, marginBottom: 12 },
  categoryScroll: { paddingLeft: 20, marginBottom: 24 },
  categoryChip: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
    borderWidth: 1.5,
    borderColor: '#e8c8e0',
  },
  activeCategoryChip: { backgroundColor: '#B06C9B', borderColor: '#B06C9B' },
  categoryText: { color: '#B06C9B', fontSize: 13, fontWeight: '600' },
  activeCategoryText: { color: '#fff' },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 14,
    gap: 12,
    justifyContent: 'space-between',
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    width: '47%',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f5e8eb',
  },
  productImage: {
    width: '100%',
    height: 90,
    borderRadius: 12,
    resizeMode: 'contain',
    backgroundColor: '#fff5f7',
    marginBottom: 10,
  },
  productName: { fontSize: 13, fontWeight: '600', color: '#333', marginBottom: 4 },
  productPrice: { fontSize: 13, color: '#B06C9B', fontWeight: '700', marginBottom: 8 },
  addBtn: { backgroundColor: '#B06C9B', borderRadius: 8, paddingVertical: 7, alignItems: 'center' },
  addBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  goToCartBtn: {
    backgroundColor: '#7A2F6F',
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  goToCartText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});