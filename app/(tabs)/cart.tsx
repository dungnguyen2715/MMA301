import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import { useCartStore } from "../../src/store/cart.store";
import { COLORS } from "@/src/constants/color";
import { SIZES } from "@/src/constants/sizes";


export default function CartScreen() {
  const { items, increase, decrease, remove, total } = useCartStore();

  // Trạng thái giỏ hàng trống trực quan hơn
  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.centerContainer} edges={["top"]}>
        <Text style={styles.emptyTitle}>Giỏ hàng trống</Text>
        <Text style={styles.emptySubtitle}>
          Hãy quay lại và chọn thêm sản phẩm nhé!
        </Text>
        <TouchableOpacity
          style={styles.shopBtn}
          onPress={() => router.replace("/home")}
        >
          <Text style={styles.shopBtnText}>Tiếp tục mua sắm</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Giỏ hàng ({items.length})</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.product.image }}
              style={styles.image}
              resizeMode="contain"
            />

            <View style={styles.infoContainer}>
              <View style={styles.rowJustify}>
                <Text numberOfLines={1} style={styles.productTitle}>
                  {item.product.title}
                </Text>
                <TouchableOpacity
                  onPress={() => remove(item.product.id)}
                  activeOpacity={0.7}
                  style={styles.removeBtn}
                >
                  <Text style={styles.removeText}>Xóa</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.productPrice}>
                ${item.product.price.toFixed(2)}
              </Text>

              <View style={styles.actionRow}>
                {/* Bộ điều khiển số lượng */}
                <View style={styles.quantityContainer}>
                  <TouchableOpacity
                    onPress={() => decrease(item.product.id)}
                    activeOpacity={0.7}
                    style={styles.qtyBtn}
                  >
                    <Text style={styles.qtyBtnText}>-</Text>
                  </TouchableOpacity>

                  <Text style={styles.qtyText}>{item.quantity}</Text>

                  <TouchableOpacity
                    onPress={() => increase(item.product.id)}
                    activeOpacity={0.7}
                    style={styles.qtyBtn}
                  >
                    <Text style={styles.qtyBtnText}>+</Text>
                  </TouchableOpacity>
                </View>

                {/* Subtotal cho từng item */}
                <Text style={styles.subtotalText}>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </Text>
              </View>
            </View>
          </View>
        )}
      />

      {/* Cố định phần tổng tiền & nút Checkout ở bottom */}
      <View style={styles.footerContainer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Tổng cộng:</Text>
          <Text style={styles.totalPrice}>${total().toFixed(2)}</Text>
        </View>

        <TouchableOpacity
          onPress={() => router.push("/checkout")}
          activeOpacity={0.9}
          style={styles.checkoutBtn}
        >
          <Text style={styles.checkoutBtnText}>Tiến hành thanh toán</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
    padding: SIZES.padding,
  },
  header: {
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.base * 1.5,
    backgroundColor: COLORS.background,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.text,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: SIZES.base,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginBottom: SIZES.padding * 1.5,
    textAlign: "center",
  },
  shopBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.padding * 1.5,
    paddingVertical: SIZES.base * 1.5,
    borderRadius: SIZES.radius,
  },
  shopBtnText: {
    color: COLORS.surface,
    fontWeight: "600",
    fontSize: 15,
  },
  listContainer: {
    paddingHorizontal: SIZES.padding,
    paddingBottom: SIZES.padding,
  },
  card: {
    flexDirection: "row",
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: SIZES.padding - 2,
    marginBottom: SIZES.padding,
    alignItems: "center",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: SIZES.radius - 4,
    backgroundColor: "#fff",
  },
  infoContainer: {
    flex: 1,
    marginLeft: SIZES.padding,
  },
  rowJustify: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  productTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.text,
    flex: 1,
    marginRight: SIZES.base,
  },
  removeBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  removeText: {
    color: COLORS.error,
    fontSize: 13,
    fontWeight: "600",
  },
  productPrice: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 2,
    marginBottom: SIZES.base,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: SIZES.base,
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.background,
    borderRadius: SIZES.radius - 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  qtyBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  qtyBtnText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  qtyText: {
    paddingHorizontal: 12,
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
  },
  subtotalText: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
  },
  footerContainer: {
    backgroundColor: COLORS.surface,
    padding: SIZES.padding,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 10,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SIZES.padding,
  },
  totalLabel: {
    fontSize: 16,
    color: COLORS.textMuted,
    fontWeight: "500",
  },
  totalPrice: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.primary,
  },
  checkoutBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: SIZES.padding,
    borderRadius: SIZES.radius,
    alignItems: "center",
    justifyContent: "center",
  },
  checkoutBtnText: {
    color: COLORS.surface,
    fontSize: 16,
    fontWeight: "700",
  },
});
