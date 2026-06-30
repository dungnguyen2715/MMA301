import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
import { Product } from "../types/product";
import { COLORS } from "../constants/color";
import { SIZES } from "../constants/sizes";

interface Props {
  item: Product;
}

export default function ProductCard({ item }: Props) {
  return (
    <TouchableOpacity 
      onPress={() => router.push(`/product/${item.id}`)}
      activeOpacity={0.9}
    >
      <View style={styles.card}>
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="contain"
        />

        <View style={styles.infoContainer}>
          <Text numberOfLines={2} style={styles.title}>
            {item.title}
          </Text>
          <Text style={styles.price}>
            ${item.price.toFixed(2)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row", // Chuyển sang hàng ngang nhìn hiện đại hơn
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    alignItems: "center",
    // Tạo hiệu ứng shadow đổ bóng nhẹ
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: SIZES.radius - 4,
    backgroundColor: "#fff",
  },
  infoContainer: {
    flex: 1,
    marginLeft: SIZES.padding,
    justifyContent: "center",
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.text,
    lineHeight: 20,
    marginBottom: SIZES.base,
  },
  price: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.primary, // Làm nổi bật giá tiền bằng màu brand
  },
});