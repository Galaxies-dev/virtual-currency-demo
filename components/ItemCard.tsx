import { View, Text, StyleSheet, Pressable } from "react-native";
import { ShopItem } from "@/data/items";
import { Colors, Rarity, Spacing, Radius } from "@/constants/theme";

interface ItemCardProps {
  item: ShopItem;
  owned?: boolean;
  showPrice?: boolean;
  onPress?: () => void;
}

export function ItemCard({ item, owned, showPrice = true, onPress }: ItemCardProps) {
  const rarity = Rarity[item.rarity];

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        { borderColor: rarity.glowColor },
        pressed && styles.pressed,
      ]}
      onPress={owned ? undefined : onPress}
    >
      <Text style={styles.emoji}>{item.emoji}</Text>
      <Text style={styles.name} numberOfLines={1}>
        {item.name}
      </Text>
      <View style={[styles.badge, { backgroundColor: rarity.badgeBg }]}>
        <Text style={[styles.badgeText, { color: rarity.color }]}>
          {rarity.label}
        </Text>
      </View>
      {showPrice && (
        <View style={styles.priceRow}>
          {owned ? (
            <Text style={styles.ownedText}>Owned ✓</Text>
          ) : (
            <>
              <Text style={styles.gemIcon}>💎</Text>
              <Text style={styles.price}>{item.price}</Text>
            </>
          )}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    padding: Spacing.md,
    alignItems: "center",
    gap: Spacing.sm,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
  emoji: {
    fontSize: 40,
  },
  name: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  gemIcon: {
    fontSize: 14,
  },
  price: {
    color: Colors.gem,
    fontSize: 16,
    fontWeight: "700",
  },
  ownedText: {
    color: Colors.success,
    fontSize: 14,
    fontWeight: "600",
  },
});
