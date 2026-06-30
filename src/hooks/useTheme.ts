import { useColorScheme } from "react-native";
import { COLORS } from "../constants/color";

export const useTheme = () => {
  const scheme = useColorScheme();

  return COLORS;
};
