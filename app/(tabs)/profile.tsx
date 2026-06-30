import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import { useAuthStore } from "../../src/store/auth.store";
import { COLORS } from "@/src/constants/color";
import { SIZES } from "@/src/constants/sizes";

export default function ProfileScreen() {
  const { logout } = useAuthStore(); // Giả định store có thông tin user, nếu không có bạn có thể bỏ qua dòng hiển thị email

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tài khoản</Text>
      </View>

      {/* Khu vực thông tin cá nhân */}
      <View style={styles.content}>
        <View style={styles.profileCard}>
          {/* Avatar giả lập (Placeholder Avatar) */}
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {"U"}
            </Text>
          </View>
          
          <View style={styles.infoContainer}>
            <Text style={styles.userName}>Người dùng ứng dụng</Text>
            <Text style={styles.userEmail}>{"user@example.com"}</Text>
          </View>
        </View>

        {/* Nút hành động */}
        <View style={styles.actionContainer}>
          <TouchableOpacity
            onPress={handleLogout}
            activeOpacity={0.8}
            style={styles.logoutBtn}
          >
            <Text style={styles.logoutBtnText}>Đăng xuất</Text>
          </TouchableOpacity>
        </View>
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
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.base * 1.5,
    backgroundColor: COLORS.background,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.text,
  },
  content: {
    flex: 1,
    paddingHorizontal: SIZES.padding,
    justifyContent: "space-between", // Đẩy nút Đăng xuất xuống dưới cho thoáng layout
    paddingBottom: SIZES.padding * 1.5,
  },
  profileCard: {
    flexDirection: "row",
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginTop: SIZES.base,
    alignItems: "center",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary + "15", // Màu primary nhưng làm mờ dạng nhạt
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.primary + "30",
  },
  avatarText: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.primary,
  },
  infoContainer: {
    marginLeft: SIZES.padding,
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
  },
  userEmail: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  actionContainer: {
    marginTop: SIZES.padding,
  },
  logoutBtn: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.error + "40", // Viền màu đỏ nhạt tạo điểm nhấn nhẹ nhàng
    paddingVertical: SIZES.padding,
    borderRadius: SIZES.radius,
    alignItems: "center",
    justifyContent: "center",
  },
  logoutBtnText: {
    color: COLORS.error, // Chuyển chữ sang màu đỏ nguy hiểm
    fontSize: 16,
    fontWeight: "600",
  },
});