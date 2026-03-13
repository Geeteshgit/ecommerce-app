import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Product } from '../types';

type ProductCardProps = {
  product: Product;
  onAddToCart: () => void;
  onToggleWishlist: () => void;
  isWishlisted: boolean;
  showDescription?: boolean;
};

export function ProductCard({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  showDescription = true,
}: ProductCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.titleContainer}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.category}>{product.category}</Text>
        </View>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
      </View>

      {showDescription ? <Text style={styles.description}>{product.description}</Text> : null}

      <View style={styles.actionsRow}>
        <Pressable style={styles.cartButton} onPress={onAddToCart}>
          <Text style={styles.cartButtonText}>Add to Cart</Text>
        </Pressable>
        <Pressable style={styles.wishlistButton} onPress={onToggleWishlist}>
          <Text style={styles.wishlistButtonText}>
            {isWishlisted ? 'Remove Wishlist' : 'Add Wishlist'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleContainer: {
    flex: 1,
    paddingRight: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  category: {
    marginTop: 4,
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
  },
  description: {
    marginTop: 10,
    color: '#374151',
    lineHeight: 20,
    fontSize: 14,
  },
  actionsRow: {
    marginTop: 14,
    flexDirection: 'row',
    gap: 10,
  },
  cartButton: {
    flex: 1,
    backgroundColor: '#111827',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  cartButtonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  wishlistButton: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  wishlistButtonText: {
    color: '#111827',
    fontWeight: '600',
  },
});
