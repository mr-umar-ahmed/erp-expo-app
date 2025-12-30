// theme/theme.ts
import { MD3LightTheme as DefaultTheme } from "react-native-paper";

export const theme = {
  ...DefaultTheme,
  roundness: 12, // smoother corners
  colors: {
    ...DefaultTheme.colors,
    primary: "#1976d2",       // classic blue for main elements
    secondary: "#03dac6",     // fresh teal accent
    background: "#fdf6f0",    // soft off-white, easy on eyes
    surface: "#fff5f0",       // slightly warmer surface
    accent: "#ff8c42",        // warm, friendly highlight
    error: "#b00020",         // standard error red
    text: "#333333",          // dark text for readability
    onPrimary: "#ffffff",     // text on primary buttons
    onSecondary: "#000000",   // text on secondary buttons
    placeholder: "#a0a0a0",  // soft grey for hints
    disabled: "#c0c0c0",     // muted disabled color
    notification: "#f50057", // bright pink for notifications
  },
  fonts: {
    ...DefaultTheme.fonts,
    regular: { fontFamily: "System", fontWeight: "400" },
    medium: { fontFamily: "System", fontWeight: "500" },
    light: { fontFamily: "System", fontWeight: "300" },
    thin: { fontFamily: "System", fontWeight: "200" },
  },
};
