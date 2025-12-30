import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Title, Button, Text, useTheme, Card } from "react-native-paper";
import { useData } from "../context/DataContext";
import { NotificationModal } from "../components/NotificationModal";

export default function HostelScreen() {
  const { hostelRooms, students, allocateRoom } = useData();
  const theme = useTheme();
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [notif, setNotif] = useState<{ visible: boolean; message: string }>({ visible: false, message: "" });

  const totalCapacity = hostelRooms.reduce((acc, room) => acc + room.capacity, 0);
  const totalOccupied = hostelRooms.reduce((acc, room) => acc + room.occupants.length, 0);
  const occupancyRate = Math.round((totalOccupied / totalCapacity) * 100);

  const assign = (room: string) => {
    if (!selectedStudent) {
      setNotif({ visible: true, message: "Select a student first." });
      return;
    }
    const ok = allocateRoom(selectedStudent, room);
    setNotif({
      visible: true,
      message: ok ? `Assigned room ${room} to student (Demo)` : `Room ${room} is full (Demo)`,
    });
    setSelectedStudent(null);
  };

  const getStudentById = (id: string) => students.find(s => s.id === id);

  return (
    <ScrollView style={[styles.container, { backgroundColor: "#0A0F24" }]}>
      <View style={styles.header}>
        <Title style={[styles.title, { color: "#E8F4FD" }]}>Hostel Management</Title>
        <Text style={[styles.subtitle, { color: "#8BACED" }]}>
          Select a student, then assign to a room
        </Text>
      </View>

      {/* Stats Overview */}
      <Card style={[styles.statsCard, { backgroundColor: "#1A1F36" }]}>
        <Card.Content style={styles.statsContent}>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: "#6366F1" }]}>{hostelRooms.length}</Text>
            <Text style={[styles.statLabel, { color: "#8BACED" }]}>Total Rooms</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: "#10B981" }]}>{totalOccupied}/{totalCapacity}</Text>
            <Text style={[styles.statLabel, { color: "#8BACED" }]}>Occupied</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: "#F59E0B" }]}>{occupancyRate}%</Text>
            <Text style={[styles.statLabel, { color: "#8BACED" }]}>Occupancy</Text>
          </View>
        </Card.Content>
      </Card>

      {/* Students Section */}
      <Title style={[styles.sectionTitle, { color: "#E8F4FD" }]}>
        Students {selectedStudent && "• Selected: " + getStudentById(selectedStudent)?.name}
      </Title>
      
      <View style={styles.studentsGrid}>
        {students.map((s) => (
          <Card
            key={s.id}
            style={[
              styles.studentCard,
              { backgroundColor: "#1A1F36" },
              selectedStudent === s.id && { borderColor: "#6366F1", borderWidth: 2 },
            ]}
            onPress={() => setSelectedStudent(s.id)}
          >
            <Card.Content style={styles.studentContent}>
              <View style={styles.studentAvatar}>
                <Text style={[styles.avatarText, { color: "#E8F4FD" }]}>
                  {s.name.split(' ').map(n => n[0]).join('')}
                </Text>
              </View>
              <View style={styles.studentInfo}>
                <Text style={[styles.studentName, { color: "#E8F4FD" }]} numberOfLines={1}>
                  {s.name}
                </Text>
                <Text style={[styles.studentDetails, { color: "#8BACED" }]}>
                  {s.roll}
                </Text>
                <View style={[
                  styles.roomBadge,
                  { backgroundColor: s.hostelRoom ? "rgba(99, 102, 241, 0.2)" : "rgba(139, 172, 237, 0.2)" }
                ]}>
                  <Text style={[
                    styles.roomText,
                    { color: s.hostelRoom ? "#6366F1" : "#8BACED" }
                  ]}>
                    {s.hostelRoom ? `🏠 ${s.hostelRoom}` : "🚫 No Room"}
                  </Text>
                </View>
              </View>
              {selectedStudent === s.id && (
                <View style={styles.selectedIndicator}>
                  <Text style={[styles.selectedText, { color: "#6366F1" }]}>✓</Text>
                </View>
              )}
            </Card.Content>
          </Card>
        ))}
      </View>

      {/* Rooms Section */}
      <Title style={[styles.sectionTitle, { color: "#E8F4FD", marginTop: 24 }]}>
        Available Rooms
      </Title>
      
      <View style={styles.roomsGrid}>
        {hostelRooms.map((r) => {
          const isFull = r.occupants.length >= r.capacity;
          const occupancyColor = isFull ? "#EF4444" : r.occupants.length > 0 ? "#F59E0B" : "#10B981";
          
          return (
            <Card key={r.room} style={[styles.roomCard, { backgroundColor: "#1A1F36" }]}>
              <Card.Content>
                <View style={styles.roomHeader}>
                  <View style={styles.roomInfo}>
                    <Text style={[styles.roomNumber, { color: "#E8F4FD" }]}>
                      🏠 Room {r.room}
                    </Text>
                    <View style={[styles.occupancyBadge, { backgroundColor: `${occupancyColor}20` }]}>
                      <Text style={[styles.occupancyText, { color: occupancyColor }]}>
                        {r.occupants.length}/{r.capacity}
                      </Text>
                    </View>
                  </View>
                  <Text style={[styles.capacityText, { color: "#8BACED" }]}>
                    {isFull ? "Full" : `${r.capacity - r.occupants.length} beds available`}
                  </Text>
                </View>

                {r.occupants.length > 0 && (
                  <View style={styles.occupantsSection}>
                    <Text style={[styles.occupantsTitle, { color: "#8BACED" }]}>
                      Current Occupants:
                    </Text>
                    {r.occupants.map((id, index) => {
                      const student = getStudentById(id);
                      return (
                        <Text key={id} style={[styles.occupantName, { color: "#E8F4FD" }]}>
                          {index + 1}. {student?.name} ({student?.roll})
                        </Text>
                      );
                    })}
                  </View>
                )}

                <Button
                  mode="contained"
                  onPress={() => assign(r.room)}
                  disabled={!selectedStudent || isFull}
                  style={[
                    styles.assignButton,
                    (!selectedStudent || isFull) ? { backgroundColor: "#374151" } : { backgroundColor: "#6366F1" }
                  ]}
                  contentStyle={styles.assignButtonContent}
                  labelStyle={styles.assignButtonLabel}
                  icon="bed"
                >
                  {isFull ? "Full" : "Assign"}
                </Button>
              </Card.Content>
            </Card>
          );
        })}
      </View>

      <NotificationModal
        visible={notif.visible}
        onDismiss={() => setNotif({ visible: false, message: "" })}
        title="Hostel Assignment"
        message={notif.message}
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
  statsCard: {
    borderRadius: 16,
    marginBottom: 20,
    elevation: 4,
  },
  statsContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: 8,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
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
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: "#2D3748",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },
  studentsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  studentCard: {
    width: "48%",
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
  },
  studentContent: {
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  studentAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#6366F1",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    fontSize: 12,
    fontWeight: "600",
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 2,
  },
  studentDetails: {
    fontSize: 10,
    marginBottom: 6,
  },
  roomBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  roomText: {
    fontSize: 8,
    fontWeight: "600",
  },
  selectedIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "rgba(99, 102, 241, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  selectedText: {
    fontSize: 12,
    fontWeight: "800",
  },
  roomsGrid: {
    gap: 12,
  },
  roomCard: {
    borderRadius: 12,
    elevation: 2,
  },
  roomHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  roomInfo: {
    flex: 1,
  },
  roomNumber: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },
  occupancyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  occupancyText: {
    fontSize: 10,
    fontWeight: "700",
  },
  capacityText: {
    fontSize: 10,
    fontWeight: "600",
  },
  occupantsSection: {
    marginBottom: 12,
    padding: 8,
    backgroundColor: "rgba(139, 172, 237, 0.1)",
    borderRadius: 6,
  },
  occupantsTitle: {
    fontSize: 10,
    fontWeight: "600",
    marginBottom: 4,
  },
  occupantName: {
    fontSize: 10,
    marginBottom: 2,
  },
  assignButton: {
    borderRadius: 8,
  },
  assignButtonContent: {
    paddingVertical: 4,
  },
  assignButtonLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
});