import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { COLORS } from "../constants/color";
import { SIZES } from "../constants/sizes";


interface Props {
  title: string;
  selected: boolean;
  onPress: () => void;
}

export default function CategoryItem({ title, selected, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.container,
        selected ? styles.selectedContainer : styles.unselectedContainer,
      ]}
    >
      <Text
        style={[
          styles.text,
          selected ? styles.selectedText : styles.unselectedText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.base * 1.2,
    borderRadius: SIZES.radius * 2, // Bo tròn dạng nhộng nhìn rất "clean"
    borderWidth: 1,
  },
  selectedContainer: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  unselectedContainer: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
  },
  text: {
    fontSize: 14,
    fontWeight: "600",
  },
  selectedText: {
    color: COLORS.surface,
  },
  unselectedText: {
    color: COLORS.textMuted,
  },
});
