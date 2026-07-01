/* eslint-disable import/no-unresolved */
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { router } from "expo-router";

import { useCartStore } from "../src/store/cart.store";
import { checkoutSchema } from "@/src/utils/checkout.schema";
import { COLORS } from "@/src/constants/color";
import { SIZES } from "@/src/constants/sizes";
import { useOrderStore } from "@/src/store/order.store";

interface FormData {
  name: string;
  email: string;
  address: string;
}

export default function CheckoutScreen() {
  const { total, clearCart, items } = useCartStore();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(checkoutSchema),
    defaultValues: {
      name: "",
      email: "",
      address: "",
    },
  });
  const addOrder = useOrderStore((state) => state.addOrder);

  const onSubmit = async (data: FormData) => {
    await addOrder({
      id: Date.now().toString(),

      customerName: data.name,

      email: data.email,

      address: data.address,

      items,

      total: total(),

      createdAt: new Date().toISOString(),
    });

    Alert.alert("Order Success", "Đặt hàng thành công", [
      {
        text: "OK",
        onPress: () => {
          clearCart();

          router.replace("/(tabs)/profile");
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header điều hướng */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerBackBtn}
          activeOpacity={0.7}
        >
          <Text style={styles.headerBackText}>← Quay lại</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Thanh toán</Text>
        <View style={{ width: 80 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Form Thông tin giao hàng */}
          <View style={styles.formCard}>
            <Text style={styles.sectionTitle}>Thông tin giao hàng</Text>

            {/* Input Họ và Tên */}
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Họ và tên</Text>
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    placeholder="Nhập đầy đủ họ tên"
                    placeholderTextColor={COLORS.textMuted}
                    value={value}
                    onChangeText={onChange}
                    style={[styles.input, errors.name && styles.inputError]}
                  />
                )}
              />
              {errors.name?.message && (
                <Text style={styles.errorText}>{errors.name.message}</Text>
              )}
            </View>

            {/* Input Email */}
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Địa chỉ Email</Text>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    placeholder="example@domain.com"
                    placeholderTextColor={COLORS.textMuted}
                    value={value}
                    onChangeText={onChange}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={[styles.input, errors.email && styles.inputError]}
                  />
                )}
              />
              {errors.email?.message && (
                <Text style={styles.errorText}>{errors.email.message}</Text>
              )}
            </View>

            {/* Input Địa chỉ */}
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Địa chỉ nhận hàng</Text>
              <Controller
                control={control}
                name="address"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    placeholder="Số nhà, tên đường, phường/xã, quận/huyện..."
                    placeholderTextColor={COLORS.textMuted}
                    value={value}
                    onChangeText={onChange}
                    multiline
                    textAlignVertical="top"
                    style={[
                      styles.input,
                      styles.textArea,
                      errors.address && styles.inputError,
                    ]}
                  />
                )}
              />
              {errors.address?.message && (
                <Text style={styles.errorText}>{errors.address.message}</Text>
              )}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Footer chứa Tổng tiền và Nút Xác nhận đặt hàng */}
      <View style={styles.footerContainer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Tổng thanh toán:</Text>
          <Text style={styles.totalPrice}>${total().toFixed(2)}</Text>
        </View>

        <TouchableOpacity
          onPress={handleSubmit(onSubmit)}
          activeOpacity={0.9}
          style={styles.submitBtn}
        >
          <Text style={styles.submitBtnText}>Xác nhận đặt hàng</Text>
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
    paddingHorizontal: SIZES.padding,
    paddingTop: SIZES.base,
    paddingBottom: SIZES.padding * 2,
  },
  formCard: {
    backgroundColor: COLORS.surface,
    padding: SIZES.padding,
    borderRadius: SIZES.radius,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: SIZES.padding,
  },
  inputWrapper: {
    marginBottom: SIZES.padding,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SIZES.base,
  },
  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: SIZES.radius,
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.padding - 2,
    fontSize: 15,
    color: COLORS.text,
  },
  inputError: {
    borderColor: COLORS.error,
  },
  textArea: {
    height: 100,
    paddingTop: SIZES.padding - 2, // Đảm bảo text không bị sát mép trên đối với Android
  },
  errorText: {
    color: COLORS.error,
    fontSize: 13,
    marginTop: 6,
    fontWeight: "500",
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
  submitBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: SIZES.padding,
    borderRadius: SIZES.radius,
    alignItems: "center",
    justifyContent: "center",
  },
  submitBtnText: {
    color: COLORS.surface,
    fontSize: 16,
    fontWeight: "700",
  },
});
