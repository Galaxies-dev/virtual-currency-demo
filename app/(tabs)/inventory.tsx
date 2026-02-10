import { View, Text, FlatList, StyleSheet } from "react-native";
import { useInventory } from "@/contexts/InventoryContext";
import { shopItems } from "@/data/items";
import { ItemCard } from "@/components/ItemCard";
import { Colors, Spacing, Rarity, RarityKey } from "@/constants/theme";

const RARITY_ORDER: RarityKey[] = ["legendary", "rare", "common"];

export default function InventoryScreen() {
  const { ownedItems } = useInventory();

  const owned = shopItems.filter((item) => ownedItems.includes(item.id));

  const grouped = RARITY_ORDER.map((rarity) => ({
    rarity,
    items: owned.filter((i) => i.rarity === rarity),
  })).filter((g) => g.items.length > 0);

  if (owned.length === 0) {
    return (
      <View style={[styles.container, styles.empty]}>
        <Text style={styles.emptyEmoji}>🏰</Text>
        <Text style={styles.emptyTitle}>No items yet</Text>
        <Text style={styles.emptySubtitle}>Visit the shop to start your collection!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={grouped}
        keyExtractor={(item) => item.rarity}
        contentContainerStyle={styles.list}
        renderItem={({ item: group }) => (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: Rarity[group.rarity].color }]}>
              {Rarity[group.rarity].label}
            </Text>
            <View style={styles.grid}>
              {group.items.map((item) => (
                <View key={item.id} style={styles.gridItem}>
                  <ItemCard item={item} showPrice={false} />
                </View>
              ))}
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  empty: {
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.sm,
  },
  emptyEmoji: {
    fontSize: 64,
  },
  emptyTitle: {
    color: Colors.text,
    fontSize: 22,
    fontWeight: "700",
  },
  emptySubtitle: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  list: {
    padding: Spacing.md,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: Spacing.md,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  gridItem: {
    width: "48%",
  },
});
