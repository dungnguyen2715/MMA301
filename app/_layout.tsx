import { useOrderStore } from "@/src/store/order.store";
import { Stack } from "expo-router";
import { useEffect } from "react";

export default function RootLayout() {
  const restoreOrders = useOrderStore((state) => state.restoreOrders);

  useEffect(() => {
    restoreOrders();
  }, []);
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="product/[id]" />
      <Stack.Screen name="checkout" />
    </Stack>
  );
}
