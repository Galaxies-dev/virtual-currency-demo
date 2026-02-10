import { View, Text, StyleSheet, Pressable, Modal } from "react-native";
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";
import { ShopItem } from "@/data/items";
import { Colors, Rarity, Spacing, Radius } from "@/constants/theme";
import { useGems } from "@/contexts/GemContext";
import { useInventory } from "@/contexts/InventoryContext";
import { useState } from "react";

interface PurchaseSheetProps {
  item: ShopItem | null;
  onClose: () => void;
}

export function PurchaseSheet({ item, onClose }: PurchaseSheetProps) {
  const { balance, spendGems } = useGems();
  const { addItem } = useInventory();
  const [buying, setBuying] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!item) return null;

  const canAfford = balance >= item.price;
  const rarity = Rarity[item.rarity];

  const handleBuy = async () => {
    setBuying(true);
    const ok = await spendGems(item.price, item.id);
    if (ok) {
      addItem(item.id);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1200);
    }
    setBuying(false);
  };

  return (
    <Modal transparent visible animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Animated.View
          entering={ZoomIn.duration(200)}
          style={styles.sheet}
        >
          <Pressable>
            {success ? (
              <Animated.View entering={FadeIn} style={styles.successContainer}>
                <Text style={styles.successEmoji}>✨</Text>
                <Text style={styles.successText}>Item Acquired!</Text>
              </Animated.View>
            ) : (
              <>
                <Text style={styles.emoji}>{item.emoji}</Text>
                <Text style={styles.name}>{item.name}</Text>
                <View
                  style={[styles.badge, { backgroundColor: rarity.badgeBg }]}
                >
                  <Text style={[styles.badgeText, { color: rarity.color }]}>
                    {rarity.label}
                  </Text>
                </View>
                <View style={styles.priceRow}>
                  <Text style={styles.gemIcon}>💎</Text>
                  <Text style={styles.priceText}>{item.price}</Text>
                </View>
                {!canAfford && (
                  <Text style={styles.warning}>Not enough gems!</Text>
                )}
                <View style={styles.buttons}>
                  <Pressable style={styles.cancelBtn} onPress={onClose}>
                    <Text style={styles.cancelText}>Cancel</Text>
                  </Pressable>
                  <Pressable
                    style={[
                      styles.buyBtn,
                      (!canAfford || buying) && styles.disabledBtn,
                    ]}
                    onPress={handleBuy}
                    disabled={!canAfford || buying}
                  >
                    <Text style={styles.buyText}>
                      {buying ? "Buying..." : "Buy"}
                    </Text>
                  </Pressable>
                </View>
              </>
            )}
          </Pressable>
        </Animated.View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    width: "100%",
    maxWidth: 320,
    alignItems: "center",
    gap: Spacing.md,
  },
  emoji: {
    fontSize: 56,
  },
  name: {
    color: Colors.text,
    fontSize: 22,
    fontWeight: "700",
  },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  gemIcon: {
    fontSize: 20,
  },
  priceText: {
    color: Colors.gem,
    fontSize: 24,
    fontWeight: "700",
  },
  warning: {
    color: Colors.danger,
    fontSize: 14,
    fontWeight: "600",
  },
  buttons: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: Spacing.sm,
    width: "100%",
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
  },
  cancelText: {
    color: Colors.textSecondary,
    fontSize: 16,
    fontWeight: "600",
  },
  buyBtn: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Colors.gem,
    alignItems: "center",
  },
  disabledBtn: {
    opacity: 0.4,
  },
  buyText: {
    color: Colors.background,
    fontSize: 16,
    fontWeight: "700",
  },
  successContainer: {
    alignItems: "center",
    gap: Spacing.md,
    paddingVertical: Spacing.lg,
  },
  successEmoji: {
    fontSize: 56,
  },
  successText: {
    color: Colors.success,
    fontSize: 22,
    fontWeight: "700",
  },
});
