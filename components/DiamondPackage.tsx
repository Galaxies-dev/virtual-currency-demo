import { View, Text, StyleSheet, Pressable } from "react-native";
import { Colors, Spacing, Radius } from "@/constants/theme";
import type { PurchasesPackage } from "react-native-purchases";

const GEM_AMOUNTS: Record<string, { gems: number; best?: boolean }> = {
  "$rc_custom_gems_50": { gems: 50 },
  "$rc_custom_gems_200": { gems: 200 },
  "$rc_custom_gems_500": { gems: 500, best: true },
  "$rc_custom_gems_1500": { gems: 1500 },
};

interface DiamondPackageProps {
  pkg: PurchasesPackage;
  onPress: () => void;
}

export function DiamondPackage({ pkg, onPress }: DiamondPackageProps) {
  const meta = GEM_AMOUNTS[pkg.identifier] ?? { gems: 0 };

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={onPress}
    >
      <View style={styles.left}>
        <Text style={styles.emoji}>💎</Text>
        <View>
          <Text style={styles.name}>{pkg.product.title}</Text>
          <Text style={styles.gems}>{meta.gems.toLocaleString()} Gems</Text>
        </View>
      </View>
      <View style={styles.right}>
        {meta.best && (
          <View style={styles.bestBadge}>
            <Text style={styles.bestText}>Best Value</Text>
          </View>
        )}
        <Text style={styles.price}>{pkg.product.priceString}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  emoji: {
    fontSize: 32,
  },
  name: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: "600",
  },
  gems: {
    color: Colors.gem,
    fontSize: 14,
    fontWeight: "500",
  },
  right: {
    alignItems: "flex-end",
    gap: Spacing.xs,
  },
  bestBadge: {
    backgroundColor: "rgba(251,191,36,0.15)",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: 10,
  },
  bestText: {
    color: Colors.gold,
    fontSize: 11,
    fontWeight: "700",
  },
  price: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: "700",
  },
});
