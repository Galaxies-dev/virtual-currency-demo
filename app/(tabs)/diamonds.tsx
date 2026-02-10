import { DiamondPackage } from "@/components/DiamondPackage";
import { GemBalance } from "@/components/GemBalance";
import { Colors, Spacing } from "@/constants/theme";
import { useGems } from "@/contexts/GemContext";
import { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import Purchases, { PurchasesPackage } from "react-native-purchases";
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";

export default function DiamondsScreen() {
  const [packages, setPackages] = useState<PurchasesPackage[]>([]);
  const [celebrating, setCelebrating] = useState(false);
  const { refreshBalance } = useGems();

  useEffect(() => {
    Purchases.getOfferings().then((offerings) => {
      const pkgs = offerings.current?.availablePackages ?? [];
      setPackages(pkgs);
    });
  }, []);

  const handlePurchase = async (pkg: PurchasesPackage) => {
    try {
      const result = await Purchases.purchasePackage(pkg);
      console.log("Purchase result:", result);
      await refreshBalance();
      setCelebrating(true);
      setTimeout(() => setCelebrating(false), 1500);
    } catch (e: any) {
      if (!e.userCancelled) {
        Alert.alert("Purchase Failed", e.message);
      }
    }
  };

  return (
    <View style={styles.container}>
      {celebrating && (
        <Animated.View entering={ZoomIn} style={styles.celebration}>
          <Text style={styles.celebrationEmoji}>🎉</Text>
          <Animated.Text entering={FadeIn.delay(200)} style={styles.celebrationText}>
            Gems Added!
          </Animated.Text>
        </Animated.View>
      )}
      <FlatList
        data={packages}
        keyExtractor={(item) => item.identifier}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <GemBalance />
            <Text style={styles.title}>Gem Store</Text>
            <Text style={styles.subtitle}>
              Purchase gems to buy items in the shop
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <DiamondPackage pkg={item} onPress={() => handlePurchase(item)} />
        )}
        ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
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
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  title: {
    color: Colors.text,
    fontSize: 24,
    fontWeight: "700",
    marginTop: Spacing.sm,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  list: {
    padding: Spacing.md,
  },
  celebration: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  celebrationEmoji: {
    fontSize: 72,
  },
  celebrationText: {
    color: Colors.gold,
    fontSize: 28,
    fontWeight: "700",
    marginTop: Spacing.md,
  },
});
