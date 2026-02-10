import { View, Text, StyleSheet } from "react-native";
import { useGems } from "@/contexts/GemContext";
import { Colors, Spacing } from "@/constants/theme";

export function GemBalance() {
  const { balance, loading } = useGems();

  return (
    <View style={styles.container}>
      <Text style={styles.gem}>💎</Text>
      <Text style={styles.balance}>{loading ? "..." : balance.toLocaleString()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    gap: Spacing.xs,
  },
  gem: {
    fontSize: 18,
  },
  balance: {
    color: Colors.gem,
    fontSize: 18,
    fontWeight: "700",
  },
});
