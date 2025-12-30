// App.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Provider as PaperProvider } from "react-native-paper";
import { DataProvider } from "./context/DataContext";
import { theme } from "./theme/theme";

import LoginScreen from "./app/login";
import DashboardScreen from "./app/dashboard";
import AdmissionsScreen from "./app/admissions";
import FeesScreen from "./app/fees";
import HostelScreen from "./app/hostel";
import ExamsScreen from "./app/exams";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <DataProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: true }}>
            <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Login (Demo)" }} />
            <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: "Dashboard" }} />
            <Stack.Screen name="Admissions" component={AdmissionsScreen} />
            <Stack.Screen name="Fees" component={FeesScreen} />
            <Stack.Screen name="Hostel" component={HostelScreen} />
            <Stack.Screen name="Exams" component={ExamsScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </DataProvider>
    </PaperProvider>
  );
}
