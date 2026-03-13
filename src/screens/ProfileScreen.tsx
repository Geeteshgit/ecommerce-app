import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useStore } from '../context/StoreContext';

export function ProfileScreen() {
  const { totalItemsInCart, wishlistItems } = useStore();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.safeArea}>
      <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.heading}>Profile</Text>

        <View style={styles.profileCard}>
          <Text style={styles.name}>John Shopper</Text>
          <Text style={styles.email}>john.shopper@example.com</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{totalItemsInCart}</Text>
            <Text style={styles.statLabel}>Items in Cart</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>{wishlistItems.length}</Text>
            <Text style={styles.statLabel}>Wishlist Items</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 12,
  },
  profileCard: {
    backgroundColor: '#111827',
    borderRadius: 14,
    padding: 18,
  },
  name: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '800',
  },
  email: {
    marginTop: 6,
    color: '#d1d5db',
    fontSize: 14,
  },
  statsRow: {
    marginTop: 16,
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },
  statLabel: {
    marginTop: 6,
    fontSize: 13,
    color: '#4b5563',
    fontWeight: '600',
  },
});
