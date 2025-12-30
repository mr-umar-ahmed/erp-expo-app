import React, { useState } from "react";
import { View, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { Button, TextInput, RadioButton, Text, Title, Card, useTheme } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { useData } from "../context/DataContext";

export default function LoginScreen() {
  const nav = useNavigation();
  const { login } = useData();
  const theme = useTheme();

  const [role, setRole] = useState<"student" | "faculty" | "admin">("student");
  const [password, setPassword] = useState("1234");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const ok = login(role, password);
    if (ok) {
      // @ts-ignore
      nav.navigate("dashboard");
    } else {
      setError("Invalid demo credentials. Use role + 1234 (Demo)");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={[styles.container, { backgroundColor: "#0A0F24" }]}
    >
      <View style={styles.header}>
        <Title style={[styles.title, { color: "#E8F4FD" }]}>CampusFlow</Title>
        <Text style={[styles.subtitle, { color: "#8BACED" }]}>Enterprise Management System</Text>
      </View>

      <Card style={[styles.card, { backgroundColor: "#1A1F36" }]}>
        <Card.Content>
          <Text style={[styles.sectionTitle, { color: "#E8F4FD" }]}>Select Role</Text>
          
          <RadioButton.Group onValueChange={(value) => setRole(value as any)} value={role}>
            <View style={styles.radioContainer}>
              <View style={[styles.radioItem, role === "student" && styles.radioItemActive]}>
                <RadioButton 
                  value="student" 
                  color="#6366F1"
                  uncheckedColor="#8BACED"
                />
                <Text style={[styles.radioText, { color: role === "student" ? "#E8F4FD" : "#8BACED" }]}>
                  Student
                </Text>
              </View>
              
              <View style={[styles.radioItem, role === "faculty" && styles.radioItemActive]}>
                <RadioButton 
                  value="faculty" 
                  color="#6366F1"
                  uncheckedColor="#8BACED"
                />
                <Text style={[styles.radioText, { color: role === "faculty" ? "#E8F4FD" : "#8BACED" }]}>
                  Faculty
                </Text>
              </View>
              
              <View style={[styles.radioItem, role === "admin" && styles.radioItemActive]}>
                <RadioButton 
                  value="admin" 
                  color="#6366F1"
                  uncheckedColor="#8BACED"
                />
                <Text style={[styles.radioText, { color: role === "admin" ? "#E8F4FD" : "#8BACED" }]}>
                  Admin
                </Text>
              </View>
            </View>
          </RadioButton.Group>

          <TextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            mode="outlined"
            style={styles.input}
            outlineColor="#2D3748"
            activeOutlineColor="#6366F1"
            textColor="#E8F4FD"
            theme={{
              colors: {
                text: "#E8F4FD",
                placeholder: "#8BACED",
                background: "#1A1F36"
              }
            }}
          />

          {error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.error}>{error}</Text>
            </View>
          ) : null}

          <Button
            mode="contained"
            onPress={handleLogin}
            style={[styles.button, { backgroundColor: "#6366F1" }]}
            contentStyle={styles.buttonContent}
            labelStyle={styles.buttonLabel}
          >
            Sign In
          </Button>

          <View style={styles.demoContainer}>
            <Text style={styles.demoTitle}>Demo Credentials</Text>
            <Text style={styles.demoText}>student / 1234</Text>
            <Text style={styles.demoText}>faculty / 1234</Text>
            <Text style={styles.demoText}>admin / 1234</Text>
          </View>
        </Card.Content>
      </Card>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 42,
    fontWeight: "800",
    marginBottom: 8,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    letterSpacing: 0.5,
  },
  card: {
    width: "100%",
    maxWidth: 400,
    padding: 8,
    borderRadius: 20,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  radioContainer: {
    marginBottom: 8,
  },
  radioItem: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 6,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "transparent",
  },
  radioItemActive: {
    backgroundColor: "rgba(99, 102, 241, 0.1)",
    borderColor: "#6366F1",
  },
  radioText: {
    fontSize: 16,
    fontWeight: "500",
    marginLeft: 8,
  },
  input: {
    marginTop: 20,
    marginBottom: 8,
    borderRadius: 12,
  },
  errorContainer: {
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.3)",
  },
  error: {
    color: "#EF4444",
    fontSize: 14,
    textAlign: "center",
  },
  button: {
    marginTop: 24,
    borderRadius: 12,
    elevation: 4,
    shadowColor: "#6366F1",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  demoContainer: {
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "rgba(139, 172, 237, 0.1)",
    alignItems: "center",
  },
  demoTitle: {
    color: "#8BACED",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  demoText: {
    color: "#8BACED",
    fontSize: 12,
    marginBottom: 2,
  },
});