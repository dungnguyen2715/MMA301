import { TextInput, StyleSheet, View } from "react-native";
import { COLORS } from "../constants/color";
import { SIZES } from "../constants/sizes";

interface Props {
  value: string;
  onChange: (text: string) => void;
  placeholder?: string; // Để optional đề phòng không truyền
}

export default function SearchBar({ value, onChange, placeholder = "Search products..." }: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={COLORS.textMuted}
        value={value}
        onChangeText={onChange}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.padding - 2,
    borderRadius: SIZES.radius,
    fontSize: 15,
    color: COLORS.text,
    // Đổ bóng nhẹ đồng bộ với Card
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
});