import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, Title, Text, Card, useTheme } from "react-native-paper";
import { useData } from "../context/DataContext";
import { NotificationModal } from "../components/NotificationModal";

export default function FeesScreen() {
  const { students, payFees } = useData();
  const theme = useTheme();
  const [receipt, setReceipt] = useState<{ visible: boolean; message: string }>({ visible: false, message: "" });

  const totalFees = 10000;
  const paidCount = students.filter(s => s.feesPaid).length;
  const pendingCount = students.length - paidCount;
  const totalCollected = paidCount * totalFees;

  const handlePay = (sId: string, name: string) => {
    payFees(sId);
    setReceipt({ visible: true, message: `Receipt: ${name} — Paid ₹${totalFees.toLocaleString()}` });
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: "#0A0F24" }]}>
      <View style={styles.header}>
        <Title style={[styles.title, { color: "#E8F4FD" }]}>Fee Management</Title>
        <Text style={[styles.subtitle, { color: "#8BACED" }]}>
          Demo — Click `&quot;`Pay`&quot;`to simulate payment
        </Text>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <Card style={[styles.statCard, { backgroundColor: "#1A1F36" }]}>
          <Card.Content style={styles.statContent}>
            <Text style={[styles.statNumber, { color: "#6366F1" }]}>{students.length}</Text>
            <Text style={[styles.statLabel, { color: "#8BACED" }]}>Total Students</Text>
          </Card.Content>
        </Card>
        
        <Card style={[styles.statCard, { backgroundColor: "#1A1F36" }]}>
          <Card.Content style={styles.statContent}>
            <Text style={[styles.statNumber, { color: "#10B981" }]}>{paidCount}</Text>
            <Text style={[styles.statLabel, { color: "#8BACED" }]}>Fees Paid</Text>
          </Card.Content>
        </Card>
        
        <Card style={[styles.statCard, { backgroundColor: "#1A1F36" }]}>
          <Card.Content style={styles.statContent}>
            <Text style={[styles.statNumber, { color: "#EF4444" }]}>{pendingCount}</Text>
            <Text style={[styles.statLabel, { color: "#8BACED" }]}>Pending</Text>
          </Card.Content>
        </Card>
        
        <Card style={[styles.statCard, { backgroundColor: "#1A1F36" }]}>
          <Card.Content style={styles.statContent}>
            <Text style={[styles.statNumber, { color: "#F59E0B" }]}>₹{totalCollected.toLocaleString()}</Text>
            <Text style={[styles.statLabel, { color: "#8BACED" }]}>Collected</Text>
          </Card.Content>
        </Card>
      </View>

      <Title style={[styles.sectionTitle, { color: "#E8F4FD" }]}>
        Student Fees ({pendingCount} Pending)
      </Title>

      {students.map((s) => (
        <Card key={s.id} style={[styles.studentCard, { backgroundColor: "#1A1F36" }]}>
          <Card.Content style={styles.studentContent}>
            <View style={styles.studentInfo}>
              <Text style={[styles.studentName, { color: "#E8F4FD" }]}>
                {s.name}
              </Text>
              <Text style={[styles.studentDetails, { color: "#8BACED" }]}>
                {s.roll} • Class {s.class}-{s.section}
              </Text>
              <View style={styles.feeDetails}>
                <Text style={[styles.feeAmount, { color: s.feesPaid ? "#10B981" : "#EF4444" }]}>
                  ₹{totalFees.toLocaleString()}
                </Text>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: s.feesPaid ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)" }
                ]}>
                  <Text style={[
                    styles.statusText,
                    { color: s.feesPaid ? "#10B981" : "#EF4444" }
                  ]}>
                    {s.feesPaid ? "✅ Paid" : "❌ Pending"}
                  </Text>
                </View>
              </View>
            </View>
            <Button
              mode="contained"
              onPress={() => handlePay(s.id, s.name)}
              disabled={s.feesPaid}
              style={[
                styles.payButton,
                s.feesPaid ? { backgroundColor: "#374151" } : { backgroundColor: "#6366F1" }
              ]}
              contentStyle={styles.payButtonContent}
              labelStyle={styles.payButtonLabel}
              icon={s.feesPaid ? "check-circle" : "currency-inr"}
            >
              {s.feesPaid ? "Paid" : "Pay"}
            </Button>
          </Card.Content>
        </Card>
      ))}

      <NotificationModal
        visible={receipt.visible}
        onDismiss={() => setReceipt({ visible: false, message: "" })}
        title="🎉 Payment Successful"
        message={receipt.message}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  statCard: {
    width: "48%",
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
  },
  statContent: {
    alignItems: "center",
    padding: 16,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },
  studentCard: {
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  studentContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  studentDetails: {
    fontSize: 12,
    color: "#8BACED",
    marginBottom: 8,
  },
  feeDetails: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  feeAmount: {
    fontSize: 16,
    fontWeight: "700",
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "600",
  },
  payButton: {
    borderRadius: 8,
    minWidth: 80,
  },
  payButtonContent: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  payButtonLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
});