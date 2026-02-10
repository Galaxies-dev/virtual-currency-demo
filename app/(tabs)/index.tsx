import { FlatList, StyleSheet, View } from "react-native";
import { useState } from "react";
import { shopItems, ShopItem } from "@/data/items";
import { useInventory } from "@/contexts/InventoryContext";
import { ItemCard } from "@/components/ItemCard";
import { GemBalance } from "@/components/GemBalance";
import { PurchaseSheet } from "@/components/PurchaseSheet";
import { Colors, Spacing } from "@/constants/theme";

export default function ShopScreen() {
  const { ownsItem } = useInventory();
  const [selectedItem, setSelectedItem] = useState<ShopItem | null>(null);

  return (
    <View style={styles.container}>
      <FlatList
        data={shopItems}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <GemBalance />
          </View>
        }
        renderItem={({ item }) => (
          <ItemCard
            item={item}
            owned={ownsItem(item.id)}
            onPress={() => setSelectedItem(item)}
          />
        )}
      />
      <PurchaseSheet
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    alignItems: "center",
    paddingVertical: Spacing.md,
  },
  list: {
    padding: Spacing.md,
    gap: Spacing.md,
  },
  row: {
    gap: Spacing.md,
  },
});
