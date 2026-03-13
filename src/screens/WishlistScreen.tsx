import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '../components/EmptyState';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

export function WishlistScreen() {
  const { wishlistItems, addToCart, toggleWishlist, isInWishlist } = useStore();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.safeArea}>
      <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.heading}>Wishlist</Text>

        {wishlistItems.length === 0 ? (
          <EmptyState
            title="No wishlist items"
            description="Tap Add Wishlist on a product to save it for later."
          />
        ) : (
          <FlatList
            data={wishlistItems}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                onAddToCart={() => addToCart(item.id)}
                onToggleWishlist={() => toggleWishlist(item.id)}
                isWishlisted={isInWishlist(item.id)}
              />
            )}
          />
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
});
