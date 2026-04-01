import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, StatusBar
} from 'react-native';
import { router } from 'expo-router';
import { useCart } from '../../context/CartContext';

export default function CartScreen() {
  const { cart, removeFromCart, changeQty, toggleCheck, toggleSelectAll, clearSelected } = useCart();

  const allChecked = cart.length > 0 && cart.every(i => i.checked);
  const selectedItems = cart.filter(i => i.checked);
  const subtotal = selectedItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = selectedItems.length > 0 ? 60 : 0;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff8f9" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.push('/')} style={styles.backBtn}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Cart 🛒</Text>
        </View>
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Text>🔍</Text>
            <TextInput style={styles.searchInput} placeholder="Search..." placeholderTextColor="#bbb" />
          </View>
          <TouchableOpacity style={styles.trashBtn} onPress={clearSelected}>
            <Text style={styles.trashIcon}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </View>

      {cart.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>🛒</Text>
          <Text style={styles.emptyText}>Your cart is empty</Text>
          <TouchableOpacity style={styles.shopBtn} onPress={() => router.push('/')}>
            <Text style={styles.shopBtnText}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} style={styles.list}>
          {cart.map((item) => (
            <View key={item.id} style={styles.cartCard}>
              <TouchableOpacity onPress={() => toggleCheck(item.id)} style={styles.checkbox}>
                <View style={[styles.checkBox, item.checked && styles.checkedBox]}>
                  {item.checked && <Text style={styles.checkMark}>✓</Text>}
                </View>
              </TouchableOpacity>

              <View style={styles.productImg}>
                <Text style={styles.productEmoji}>{item.emoji}</Text>
              </View>

              <View style={styles.productInfo}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productPrice}>Rs. {item.price.toLocaleString()}</Text>
                <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.qtyControl}>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => changeQty(item.id, -1)}>
                  <Text style={styles.qtyBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qtyNum}>{item.qty}</Text>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => changeQty(item.id, 1)}>
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
          <View style={{ height: 160 }} />
        </ScrollView>
      )}

      {/* Bottom Summary */}
      {cart.length > 0 && (
        <View style={styles.bottomBar}>
          <View style={styles.selectAllRow}>
            <TouchableOpacity onPress={toggleSelectAll} style={styles.checkboxSmall}>
              <View style={[styles.checkBox, allChecked && styles.checkedBox]}>
                {allChecked && <Text style={styles.checkMark}>✓</Text>}
              </View>
              <Text style={styles.selectAllText}>Select All</Text>
            </TouchableOpacity>

            <View>
              <Text style={styles.subtotalLabel}>
                Subtotal: <Text style={styles.subtotalAmount}>Rs. {subtotal.toLocaleString()}</Text>
              </Text>
              <Text style={styles.shippingText}>Shipping: Rs. {shipping}</Text>
            </View>

            <TouchableOpacity style={styles.checkoutBtn}>
              <Text style={styles.checkoutText}>Check Out ({selectedItems.length})</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff8f9' },
  header: {
    backgroundColor: '#fff',
    paddingTop: 52,
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f5e0e5',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 12,
  },
  backBtn: {
    backgroundColor: '#fff5f7',
    borderRadius: 10,
    padding: 8,
    borderWidth: 1,
    borderColor: '#f0d8de',
  },
  backIcon: { fontSize: 18, color: '#b5294e', fontWeight: '700' },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2d2d2d',
  },
  searchRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f0f2',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 8,
    borderWidth: 1,
    borderColor: '#f0d8de',
  },
  searchInput: { flex: 1, fontSize: 13, color: '#333' },
  trashBtn: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#f0d8de',
  },
  trashIcon: { fontSize: 18 },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  emptyEmoji: { fontSize: 60 },
  emptyText: { fontSize: 16, color: '#aaa', fontWeight: '600' },
  shopBtn: {
    backgroundColor: '#b5294e',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginTop: 8,
  },
  shopBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  list: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  cartCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f5e8eb',
  },
  checkbox: {},
  checkBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedBox: { backgroundColor: '#b5294e', borderColor: '#b5294e' },
  checkMark: { color: '#fff', fontWeight: '800', fontSize: 12 },
  productImg: {
    width: 65,
    height: 65,
    backgroundColor: '#fff5f7',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productEmoji: { fontSize: 34 },
  productInfo: { flex: 1 },
  productName: { fontSize: 13, fontWeight: '700', color: '#333', marginBottom: 4 },
  productPrice: { fontSize: 13, color: '#b5294e', fontWeight: '600', marginBottom: 4 },
  removeText: { fontSize: 12, color: '#e05', fontWeight: '600' },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f0f2',
    borderRadius: 10,
    padding: 4,
    gap: 6,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#f0d8de',
  },
  qtyBtnText: { fontSize: 16, color: '#b5294e', fontWeight: '700' },
  qtyNum: { fontSize: 14, fontWeight: '700', color: '#333', minWidth: 18, textAlign: 'center' },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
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
  selectAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  checkboxSmall: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  selectAllText: { fontSize: 13, color: '#555', fontWeight: '600' },
  subtotalLabel: { fontSize: 13, color: '#555' },
  subtotalAmount: { color: '#b5294e', fontWeight: '800' },
  shippingText: { fontSize: 11, color: '#aaa' },
  checkoutBtn: {
    backgroundColor: '#b5294e',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    shadowColor: '#b5294e',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
  },
  checkoutText: { color: '#fff', fontWeight: '700', fontSize: 13 },
});