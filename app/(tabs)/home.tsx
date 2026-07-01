import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";

import ProductCard from "../../src/components/ProductCard";
import SearchBar from "../../src/components/SearchBar";
import CategoryItem from "../../src/components/CategoryItem";

import { useProductStore } from "../../src/store/product.store";
import { COLORS } from "@/src/constants/color";
import { SIZES } from "@/src/constants/sizes";


export default function HomeScreen() {
  const {
    filteredProducts,
    categories,
    selectedCategory,
    loading,
    error,
    fetchProducts,
    search,
    filterCategory,
  } = useProductStore();

  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSearch = (text: string) => {
    setKeyword(text);
    search(text);
  };

  // Trạng thái Loading đẹp hơn
  if (loading) {
    return (
      <SafeAreaView style={styles.centerContainer} edges={["top"]}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Đang tải sản phẩm...</Text>
      </SafeAreaView>
    );
  }

  // Trạng thái Error trực quan
  if (error) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Phần Header cố định: Tiêu đề + Thanh tìm kiếm */}
      <View style={styles.headerSection}>
        <Text style={styles.brandTitle}>Khám Phá</Text>
        <SearchBar
          value={keyword}
          onChange={handleSearch}
          placeholder="Tìm kiếm sản phẩm..."
        />
      </View>

      {/* Danh sách sản phẩm chính */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ProductCard item={item} />}
        // Đưa danh mục nằm ngang vào Header của List dọc
        ListHeaderComponent={() => (
          <View style={styles.categorySection}>
            <Text style={styles.sectionTitle}>Danh mục</Text>
            <FlatList
              horizontal
              data={["All", ...categories]}
              keyExtractor={(item) => item}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryListContainer}
              renderItem={({ item }) => (
                <CategoryItem
                  title={item}
                  selected={selectedCategory === item}
                  onPress={() => filterCategory(item)}
                />
              )}
            />
          </View>
        )}
        contentContainerStyle={styles.productListContainer}
        showsVerticalScrollIndicator={false}
        // Hiển thị thông báo nếu không tìm thấy sản phẩm nào
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Không tìm thấy sản phẩm phù hợp
            </Text>
          </View>
        )}
      />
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
  },
  loadingText: {
    marginTop: SIZES.base,
    color: COLORS.textMuted,
    fontSize: 14,
  },
  errorBox: {
    padding: SIZES.padding,
    backgroundColor: "#FEE2E2",
    borderRadius: SIZES.radius,
    margin: SIZES.padding,
  },
  errorText: {
    color: COLORS.error,
    textAlign: "center",
    fontWeight: "500",
  },
  headerSection: {
    paddingHorizontal: SIZES.padding,
    paddingTop: SIZES.base,
    paddingBottom: SIZES.base,
    backgroundColor: COLORS.background,
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: SIZES.base * 1.5,
  },
  categorySection: {
    marginBottom: SIZES.base,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SIZES.base,
    paddingHorizontal: SIZES.padding,
  },
  categoryListContainer: {
    paddingHorizontal: SIZES.padding,
    gap: SIZES.base, // Tạo khoảng cách đều giữa các nút category (RN mới hỗ trợ gap cho FlatList)
  },
  productListContainer: {
    paddingBottom: SIZES.padding * 2,
    gap: SIZES.padding,
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: SIZES.padding * 2,
    marginTop: 40,
  },
  emptyText: {
    color: COLORS.textMuted,
    fontSize: 16,
  },
});
