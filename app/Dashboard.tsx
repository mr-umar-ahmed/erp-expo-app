import React, { useMemo } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Title, Card, Paragraph, Button, Text, useTheme } from "react-native-paper";
import { useData } from "../context/DataContext";
import { useNavigation } from "@react-navigation/native";

export default function DashboardScreen() {
  const { students, hostelRooms, exams, currentUser, logout } = useData();
  const nav = useNavigation();
  const theme = useTheme();

  const admissionsCount = students.length;
  const feesCollected = students.filter(s => s.feesPaid).length;
  const hostelOccupancy = hostelRooms.reduce((acc, r) => acc + r.occupants.length, 0);

  const passPercentage = useMemo(() => {
    let total = 0, pass = 0;
    exams.forEach(e => {
      const marks = Object.values(e.marks);
      if (!marks.length) return;
      const avg = marks.reduce((a, b) => a + b, 0) / marks.length;
      total++;
      if (avg >= 40) pass++;
    });
    return total ? Math.round((pass / total) * 100) : 0;
  }, [exams]);

  const stats = [
    { 
      title: "Admissions", 
      value: `${admissionsCount} students`,
      icon: "👨‍🎓",
      color: "#6366F1"
    },
    { 
      title: "Fees Collected", 
      value: `${feesCollected} paid`,
      icon: "💰",
      color: "#10B981"
    },
    { 
      title: "Hostel Occupancy", 
      value: `${hostelOccupancy} students`,
      icon: "🏠",
      color: "#F59E0B"
    },
    { 
      title: "Overall Pass %", 
      value: `${passPercentage}%`,
      icon: "📊",
      color: "#EF4444"
    },
  ];

  const modules = [
    { name: "Admissions", icon: "👨‍🎓", color: "#6366F1" },
    { name: "Fees", icon: "💰", color: "#10B981" },
    { name: "Hostel", icon: "🏠", color: "#F59E0B" },
    { name: "Exams", icon: "📝", color: "#8B5CF6" },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: "#0A0F24" }]}>
      <View style={styles.header}>
        <Title style={[styles.title, { color: "#E8F4FD" }]}>Dashboard</Title>
        <View style={styles.userInfo}>
          <Text style={[styles.userRole, { color: "#8BACED" }]}>
            Logged in as: <Text style={styles.roleHighlight}>{currentUser?.role}</Text>
          </Text>
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: "#E8F4FD" }]}>Overview</Text>
      <View style={styles.grid}>
        {stats.map((item) => (
          <Card 
            key={item.title} 
            style={[styles.card, { backgroundColor: "#1A1F36" }]}
          >
            <Card.Content style={styles.cardContent}>
              <View style={[styles.iconContainer, { backgroundColor: `${item.color}20` }]}>
                <Text style={styles.icon}>{item.icon}</Text>
              </View>
              <View style={styles.cardText}>
                <Text style={[styles.cardTitle, { color: "#E8F4FD" }]}>{item.title}</Text>
                <Text style={[styles.cardValue, { color: item.color }]}>{item.value}</Text>
              </View>
            </Card.Content>
          </Card>
        ))}
      </View>

      <Text style={[styles.sectionTitle, { color: "#E8F4FD", marginTop: 24 }]}>Modules</Text>
      <View style={styles.modulesGrid}>
        {modules.map((module) => (
          <Card 
            key={module.name}
            style={[styles.moduleCard, { backgroundColor: "#1A1F36" }]}
            onPress={() => (nav as any).navigate(module.name)}
          >
            <Card.Content style={styles.moduleContent}>
              <View style={[styles.moduleIcon, { backgroundColor: `${module.color}20` }]}>
                <Text style={[styles.moduleIconText, { color: module.color }]}>
                  {module.icon}
                </Text>
              </View>
              <Text style={[styles.moduleName, { color: "#E8F4FD" }]}>
                {module.name}
              </Text>
            </Card.Content>
          </Card>
        ))}
      </View>

      <Button
        mode="outlined"
        onPress={() => { logout(); (nav as any).navigate("Login"); }}
        style={styles.logoutButton}
        contentStyle={styles.logoutButtonContent}
        labelStyle={styles.logoutButtonLabel}
        theme={{ colors: { primary: "#EF4444" } }}
      >
        Logout
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 8,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  userRole: {
    fontSize: 14,
  },
  roleHighlight: {
    fontWeight: "600",
    color: "#6366F1",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    marginBottom: 16,
    borderRadius: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  icon: {
    fontSize: 20,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 4,
  },
  cardValue: {
    fontSize: 18,
    fontWeight: "700",
  },
  modulesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  moduleCard: {
    width: "48%",
    marginBottom: 16,
    borderRadius: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
  moduleContent: {
    alignItems: "center",
    padding: 20,
  },
  moduleIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  moduleIconText: {
    fontSize: 24,
  },
  moduleName: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  logoutButton: {
    marginTop: 24,
    marginBottom: 32,
    borderColor: "#EF4444",
    borderRadius: 12,
    borderWidth: 1.5,
  },
  logoutButtonContent: {
    paddingVertical: 6,
  },
  logoutButtonLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
});