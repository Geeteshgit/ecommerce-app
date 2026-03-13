import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '../components/EmptyState';
import { useStore } from '../context/StoreContext';

export function CartScreen() {
  const { cartItems, cartTotal, increaseQuantity, decreaseQuantity, removeFromCart } = useStore();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.safeArea}>
      <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.heading}>Cart</Text>

        {cartItems.length === 0 ? (
          <EmptyState
            title="Your cart is empty"
            description="Add products from the Products page to see them here."
          />
        ) : (
          <>
            <FlatList
              data={cartItems}
              keyExtractor={(item) => item.product.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.listContent}
              renderItem={({ item }) => (
                <View style={styles.itemCard}>
                  <View style={styles.rowBetween}>
                    <View style={styles.itemInfo}>
                      <Text style={styles.itemName}>{item.product.name}</Text>
                      <Text style={styles.itemPrice}>${item.product.price.toFixed(2)}</Text>
                    </View>
                    <Pressable onPress={() => removeFromCart(item.product.id)}>
                      <Text style={styles.removeText}>Remove</Text>
                    </Pressable>
                  </View>

                  <View style={styles.quantityRow}>
                    <Pressable style={styles.qtyButton} onPress={() => decreaseQuantity(item.product.id)}>
                      <Text style={styles.qtyButtonText}>-</Text>
                    </Pressable>
                    <Text style={styles.quantityValue}>{item.quantity}</Text>
                    <Pressable style={styles.qtyButton} onPress={() => increaseQuantity(item.product.id)}>
                      <Text style={styles.qtyButtonText}>+</Text>
                    </Pressable>
                    <Text style={styles.lineTotal}>
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </Text>
                  </View>
                </View>
              )}
            />

            <View style={styles.footer}>
              <Text style={styles.footerLabel}>Total</Text>
              <Text style={styles.footerValue}>${cartTotal.toFixed(2)}</Text>
            </View>
          </>
        )}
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
  listContent: {
    paddingBottom: 20,
  },
  itemCard: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemInfo: {
    flex: 1,
    paddingRight: 10,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  itemPrice: {
    marginTop: 4,
    fontSize: 14,
    color: '#6b7280',
  },
  removeText: {
    color: '#b91c1c',
    fontWeight: '600',
  },
  quantityRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  qtyButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  quantityValue: {
    minWidth: 24,
    textAlign: 'center',
    fontWeight: '700',
    color: '#1f2937',
  },
  lineTotal: {
    marginLeft: 'auto',
    fontWeight: '700',
    color: '#111827',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerLabel: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '600',
  },
  footerValue: {
    fontSize: 20,
    color: '#111827',
    fontWeight: '800',
  },
});
