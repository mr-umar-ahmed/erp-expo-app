// theme/colors.ts
import { Platform } from "react-native";

// Dark Mode Tint Colors
const tintColorDark = "#4FC3F7";  // lighter blue for dark mode

export const Colors = {
  text: "#ECEDEE",
  background: "#121212",
  surface: "#1E1E1E",
  primary: tintColorDark,
  secondary: "#03DAC6",
  accent: "#FFB74D",
  error: "#CF6679",
  warning: "#FFA000",
  success: "#81C784",
  icon: "#9BA1A6",
  tabIconDefault: "#9BA1A6",
  tabIconSelected: tintColorDark,
  placeholder: "#8E8E93",
  disabled: "#555555",
};

export const Fonts = Platform.select({
  ios: {
    sans: "System",
    serif: "Times New Roman",
    rounded: "SF Pro Rounded",
    mono: "Menlo",
  },
  android: {
    sans: "Roboto",
    serif: "serif",
    rounded: "sans-serif-rounded",
    mono: "monospace",
  },
  default: {
    sans: "system-ui",
    serif: "serif",
    rounded: "system-ui",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
