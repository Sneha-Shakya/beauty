import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';

const notifications = [
  { id: '1', icon: '🔥', title: 'Flash Sale is Live!', desc: 'Up to 40% off on Skincare. Limited time only!', time: '2 min ago', unread: true },
  { id: '2', icon: '📦', title: 'Order Shipped', desc: 'Your order #1023 has been dispatched.', time: '1 hr ago', unread: true },
  { id: '3', icon: '💄', title: 'New Arrivals', desc: 'Check out our new Matte Lipstick collection!', time: '3 hrs ago', unread: false },
  { id: '4', icon: '⭐', title: 'Review Reminder', desc: 'How was your Rose Glow Serum? Leave a review!', time: 'Yesterday', unread: false },
  { id: '5', icon: '🎁', title: 'Birthday Offer!', desc: 'Special 20% discount just for you today!', time: '2 days ago', unread: false },
];

export default function NotificationScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff8f9" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications 🔔</Text>
        <TouchableOpacity>
          <Text style={styles.clearAll}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.list}>
        {notifications.map((n) => (
          <TouchableOpacity
            key={n.id}
            style={[styles.notifCard, n.unread && styles.unreadCard]}
          >
            <View style={styles.iconBox}>
              <Text style={styles.iconText}>{n.icon}</Text>
            </View>
            <View style={styles.textBox}>
              <Text style={styles.notifTitle}>{n.title}</Text>
              <Text style={styles.notifDesc}>{n.desc}</Text>
              <Text style={styles.notifTime}>{n.time}</Text>
            </View>
            {n.unread && <View style={styles.unreadDot} />}
          </TouchableOpacity>
        ))}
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
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#2d2d2d' },
  clearAll: { color: '#b5294e', fontWeight: '600', fontSize: 13 },
  list: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  notifCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f5e8eb',
  },
  unreadCard: {
    borderColor: '#f0c8d4',
    backgroundColor: '#fff9fb',
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#fff0f4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: { fontSize: 22 },
  textBox: { flex: 1 },
  notifTitle: { fontSize: 14, fontWeight: '700', color: '#2d2d2d', marginBottom: 3 },
  notifDesc: { fontSize: 12, color: '#777', lineHeight: 18, marginBottom: 4 },
  notifTime: { fontSize: 11, color: '#bbb' },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#b5294e',
    marginTop: 4,
  },
});
