// app/_layout.tsx
import { Stack } from "expo-router";
import { Provider as PaperProvider } from "react-native-paper";
import { DataProvider } from "../context/DataContext";
import { theme } from "../theme/theme";

export default function RootLayout() {
  return (
    <PaperProvider theme={theme}>
      <DataProvider>
        <Stack>
          <Stack.Screen name="login" options={{ title: "Login (Demo)" }} />
          <Stack.Screen name="Dashboard" options={{ title: "Dashboard" }} />
          <Stack.Screen name="admissions" options={{ title: "Admissions" }} />
          <Stack.Screen name="Fees" options={{ title: "Fees" }} />
          <Stack.Screen name="Hostel" options={{ title: "Hostel" }} />
          <Stack.Screen name="exams" options={{ title: "Exams" }} />
        </Stack>
      </DataProvider>
    </PaperProvider>
  );
}
