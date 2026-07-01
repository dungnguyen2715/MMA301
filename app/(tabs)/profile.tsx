import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  FlatList,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import { Ionicons } from "@expo/vector-icons";

import { useAuthStore } from "../../src/store/auth.store";
import { useOrderStore } from "../../src/store/order.store";


import { COLORS } from "@/src/constants/color";
import { SIZES } from "@/src/constants/sizes";

export default function ProfileScreen() {
  const { logout } = useAuthStore();

  const orders = useOrderStore((state) => state.orders);



  const handleLogout = async () => {
    await logout();

    router.replace("/(auth)/login");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      <FlatList
        data={orders.slice(0, 3)}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <>
            <Text style={styles.headerTitle}>Tài khoản</Text>

            <View style={styles.profileCard}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>U</Text>
              </View>

              <Text style={styles.userName}>Người dùng ứng dụng</Text>

              <Text style={styles.userEmail}>user@example.com</Text>
            </View>

            <View style={styles.section}>
              <TouchableOpacity
                style={styles.menuItem}
                // onPress={() => router.push("/orders")}
              >
                <View style={styles.menuLeft}>
                  <Ionicons
                    name="bag-outline"
                    size={22}
                    color={COLORS.primary}
                  />

                  <Text style={styles.menuText}>Đơn hàng của tôi</Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={COLORS.textMuted}
                />
              </TouchableOpacity>

              <View style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <Ionicons
                    name="moon-outline"
                    size={22}
                    color={COLORS.primary}
                  />

                  <Text style={styles.menuText}>Chế độ tối</Text>
                </View>

               
              </View>

              <View style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <Ionicons
                    name="information-circle-outline"
                    size={22}
                    color={COLORS.primary}
                  />

                  <Text style={styles.menuText}>Phiên bản</Text>
                </View>

                <Text style={styles.version}>1.0.0</Text>
              </View>
            </View>

            <Text style={styles.orderTitle}>Đơn hàng gần đây</Text>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <Text style={styles.orderId}>#{item.id}</Text>

            <Text style={styles.orderDate}>
              {new Date(item.createdAt).toLocaleDateString()}
            </Text>

            <Text style={styles.orderPrice}>${item.total.toFixed(2)}</Text>
          </View>
        )}
        ListFooterComponent={
          <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
            <Text style={styles.logoutText}>Đăng xuất</Text>
          </TouchableOpacity>
        }
        contentContainerStyle={{
          padding: SIZES.padding,
        }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 20,
  },

  profileCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: SIZES.padding * 1.5,
    alignItems: "center",
    marginBottom: 20,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.primary + "20",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },

  avatarText: {
    fontSize: 32,
    fontWeight: "700",
    color: COLORS.primary,
  },

  userName: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
  },

  userEmail: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 4,
  },

  section: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    marginBottom: 24,
  },

  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  menuText: {
    marginLeft: 12,
    fontSize: 16,
    color: COLORS.text,
  },

  version: {
    color: COLORS.textMuted,
  },

  orderTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 12,
  },

  orderCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginBottom: 12,
  },

  orderId: {
    fontWeight: "700",
    color: COLORS.text,
  },

  orderDate: {
    color: COLORS.textMuted,
    marginTop: 4,
  },

  orderPrice: {
    marginTop: 8,
    color: COLORS.primary,
    fontWeight: "700",
  },

  logoutBtn: {
    backgroundColor: COLORS.error,
    padding: SIZES.padding,
    borderRadius: SIZES.radius,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 30,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
