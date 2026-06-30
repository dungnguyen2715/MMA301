import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  StatusBar,
  ScrollView,
  Alert,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { Product } from "../../src/types/product";
import { getProduct } from "../../src/services/product.service";
import { useCartStore } from "../../src/store/cart.store";
import { COLORS } from "@/src/constants/color";
import { SIZES } from "@/src/constants/sizes";

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    const fetch = async () => {
      const data = await getProduct(Number(id));
      setProduct(data);
      setLoading(false);
    };

    fetch();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorText}>Không tìm thấy sản phẩm</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Quay lại</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerBackBtn}
          activeOpacity={0.7}
        >
          <Text style={styles.headerBackText}>← Quay lại</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          Chi tiết
        </Text>
        <View style={{ width: 60 }} /> {/* Giữ cân bằng layout */}
      </View>

      {/* Nội dung chi tiết sản phẩm */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.productTitle}>{product.title}</Text>
          <Text style={styles.productPrice}>${product.price.toFixed(2)}</Text>

          <View style={styles.divider} />

          <Text style={styles.descriptionTitle}>Mô tả sản phẩm</Text>
          <Text style={styles.productDescription}>{product.description}</Text>
        </View>
      </ScrollView>

      {/* Cố định nút Add to Cart ở dưới cùng */}
      <View style={styles.footerContainer}>
        <TouchableOpacity
          onPress={() => {
            addToCart(product);
            Alert.alert("Đã thêm vào giỏ hàng");
          }}
          activeOpacity={0.9}
          style={styles.addToCartBtn}
        >
          <Text style={styles.addToCartBtnText}>Thêm vào giỏ hàng</Text>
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
  errorText: {
    fontSize: 16,
    color: COLORS.textMuted,
    marginBottom: SIZES.padding,
  },
  backBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.padding * 1.5,
    paddingVertical: SIZES.base * 1.5,
    borderRadius: SIZES.radius,
  },
  backBtnText: {
    color: COLORS.surface,
    fontWeight: "600",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.base * 1.5,
    backgroundColor: COLORS.background,
  },
  headerBackBtn: {
    paddingVertical: 4,
    width: 80,
  },
  headerBackText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
    textAlign: "center",
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SIZES.padding * 2,
  },
  imageContainer: {
    backgroundColor: COLORS.surface,
    padding: SIZES.padding,
    marginHorizontal: SIZES.padding,
    borderRadius: SIZES.radius,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  image: {
    width: 280,
    height: 280,
    backgroundColor: "#fff",
  },
  infoContainer: {
    paddingHorizontal: SIZES.padding,
    marginTop: SIZES.padding * 1.5,
  },
  productTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.text,
    lineHeight: 28,
  },
  productPrice: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.primary,
    marginTop: SIZES.base,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SIZES.padding,
  },
  descriptionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SIZES.base,
  },
  productDescription: {
    fontSize: 14,
    color: COLORS.textMuted,
    lineHeight: 22,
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
  addToCartBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: SIZES.padding,
    borderRadius: SIZES.radius,
    alignItems: "center",
    justifyContent: "center",
  },
  addToCartBtnText: {
    color: COLORS.surface,
    fontSize: 16,
    fontWeight: "700",
  },
});
