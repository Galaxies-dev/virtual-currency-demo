import { useEffect, useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import Purchases from "react-native-purchases";
import { GemProvider } from "@/contexts/GemContext";
import { InventoryProvider } from "@/contexts/InventoryContext";
import { Colors } from "@/constants/theme";

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    Purchases.configure({
      apiKey: process.env.EXPO_PUBLIC_RC_API_KEY!,
    });
    setReady(true);
  }, []);

  if (!ready) return null;

  return (
    <GemProvider>
      <InventoryProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.background } }} />
      </InventoryProvider>
    </GemProvider>
  );
}
