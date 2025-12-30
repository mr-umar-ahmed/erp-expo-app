import React, { useState } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import {
  TextInput,
  Button,
  Title,
  Text,
  List,
  Modal,
  Portal,
  Snackbar,
  Card,
  useTheme,
} from "react-native-paper";
import { useData } from "../context/DataContext";
import { StudentAvatar } from "../components/StudentAvatar";

export default function AdmissionsScreen() {
  const { addStudent, students } = useData();
  const theme = useTheme();

  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [className, setClassName] = useState("");
  const [section, setSection] = useState("");
  const [gender, setGender] = useState<"M" | "F">("M");
  const [dob, setDob] = useState("2004-01-01");
  const [parentName, setParentName] = useState("");
  const [contact, setContact] = useState("");
  const [snackbar, setSnackbar] = useState({ visible: false, message: "" });

  const resetForm = () => {
    setName("");
    setRoll("");
    setClassName("");
    setSection("");
    setGender("M");
    setDob("2004-01-01");
    setParentName("");
    setContact("");
  };

  const onAdd = () => {
    if (
      !name.trim() ||
      !roll.trim() ||
      !className.trim() ||
      !section.trim() ||
      !parentName.trim() ||
      !contact.trim()
    ) {
      setSnackbar({ visible: true, message: "All fields required (Demo)" });
      return;
    }

    if (students.find((s) => s.roll.trim() === roll.trim())) {
      setSnackbar({ visible: true, message: "Roll number already in use" });
      return;
    }

    addStudent({
      name: name.trim(),
      roll: roll.trim(),
      class: className.trim(),
      section: section.trim(),
      gender,
      dob: dob.trim(),
      parentName: parentName.trim(),
      contact: contact.trim(),
      hostelRoom: null,
      feesPaid: false,
    });

    setSnackbar({ visible: true, message: `Added ${name} (Demo)` });
    resetForm();
    setModalVisible(false);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: "#0A0F24" }]}>
      <View style={styles.header}>
        <Title style={[styles.title, { color: "#E8F4FD" }]}>Admissions</Title>
        <Text style={[styles.subtitle, { color: "#8BACED" }]}>
          Demo — Fake Data Only
        </Text>
      </View>

      <Card style={[styles.statsCard, { backgroundColor: "#1A1F36" }]}>
        <Card.Content style={styles.statsContent}>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: "#6366F1" }]}>
              {students.length}
            </Text>
            <Text style={[styles.statLabel, { color: "#8BACED" }]}>
              Total Students
            </Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: "#10B981" }]}>
              {students.filter(s => s.feesPaid).length}
            </Text>
            <Text style={[styles.statLabel, { color: "#8BACED" }]}>
              Fees Paid
            </Text>
          </View>
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        onPress={() => setModalVisible(true)}
        style={[styles.addButton, { backgroundColor: "#6366F1" }]}
        contentStyle={styles.buttonContent}
        labelStyle={styles.buttonLabel}
        icon="account-plus"
      >
        Add New Student
      </Button>

      <Title style={[styles.sectionTitle, { color: "#E8F4FD" }]}>
        Current Students ({students.length})
      </Title>
      
      {students.map((s) => (
        <Card key={s.id} style={[styles.studentCard, { backgroundColor: "#1A1F36" }]}>
          <Card.Content style={styles.studentContent}>
            <StudentAvatar name={s.name}  />
            <View style={styles.studentInfo}>
              <Text style={[styles.studentName, { color: "#E8F4FD" }]}>
                {s.name}
              </Text>
              <Text style={[styles.studentDetails, { color: "#8BACED" }]}>
                {s.roll} • Class {s.class}-{s.section}
              </Text>
              <Text style={[styles.studentDetails, { color: "#8BACED" }]}>
                📞 {s.contact} • 👨‍👩‍👧‍👦 {s.parentName}
              </Text>
              <View style={styles.statusContainer}>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: s.feesPaid ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)" }
                ]}>
                  <Text style={[
                    styles.statusText,
                    { color: s.feesPaid ? "#10B981" : "#EF4444" }
                  ]}>
                    {s.feesPaid ? "💰 Fees Paid" : "❌ Fees Pending"}
                  </Text>
                </View>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: s.hostelRoom ? "rgba(99, 102, 241, 0.2)" : "rgba(139, 172, 237, 0.2)" }
                ]}>
                  <Text style={[
                    styles.statusText,
                    { color: s.hostelRoom ? "#6366F1" : "#8BACED" }
                  ]}>
                    {s.hostelRoom ? `🏠 Room ${s.hostelRoom}` : "🏠 No Hostel"}
                  </Text>
                </View>
              </View>
            </View>
          </Card.Content>
        </Card>
      ))}

      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          contentContainerStyle={[styles.modal, { backgroundColor: "#1A1F36" }]}
        >
          <ScrollView>
            <Title style={[styles.modalTitle, { color: "#E8F4FD" }]}>
              Add New Student
            </Title>

            <TextInput
              label="Full Name"
              value={name}
              onChangeText={setName}
              style={styles.input}
              mode="outlined"
              outlineColor="#2D3748"
              activeOutlineColor="#6366F1"
              textColor="#E8F4FD"
              theme={{ colors: { text: "#E8F4FD", placeholder: "#8BACED" } }}
            />
            
            <TextInput
              label="Roll Number"
              value={roll}
              onChangeText={setRoll}
              style={styles.input}
              mode="outlined"
              keyboardType="number-pad"
              outlineColor="#2D3748"
              activeOutlineColor="#6366F1"
              textColor="#E8F4FD"
              theme={{ colors: { text: "#E8F4FD", placeholder: "#8BACED" } }}
            />
            
            <View style={styles.rowInputs}>
              <TextInput
                label="Class"
                value={className}
                onChangeText={setClassName}
                style={[styles.input, styles.halfInput]}
                mode="outlined"
                outlineColor="#2D3748"
                activeOutlineColor="#6366F1"
                textColor="#E8F4FD"
                theme={{ colors: { text: "#E8F4FD", placeholder: "#8BACED" } }}
              />
              <TextInput
                label="Section"
                value={section}
                onChangeText={setSection}
                style={[styles.input, styles.halfInput]}
                mode="outlined"
                outlineColor="#2D3748"
                activeOutlineColor="#6366F1"
                textColor="#E8F4FD"
                theme={{ colors: { text: "#E8F4FD", placeholder: "#8BACED" } }}
              />
            </View>

            <Text style={[styles.label, { color: "#E8F4FD" }]}>Gender</Text>
            <View style={styles.genderContainer}>
              <Button
                mode={gender === "M" ? "contained" : "outlined"}
                onPress={() => setGender("M")}
                style={[styles.genderButton, gender === "M" && { backgroundColor: "#6366F1" }]}
                labelStyle={styles.genderButtonLabel}
              >
                👦 Male
              </Button>
              <Button
                mode={gender === "F" ? "contained" : "outlined"}
                onPress={() => setGender("F")}
                style={[styles.genderButton, gender === "F" && { backgroundColor: "#EC4899" }]}
                labelStyle={styles.genderButtonLabel}
              >
                👧 Female
              </Button>
            </View>

            <TextInput
              label="Date of Birth"
              value={dob}
              onChangeText={setDob}
              style={styles.input}
              mode="outlined"
              placeholder="YYYY-MM-DD"
              outlineColor="#2D3748"
              activeOutlineColor="#6366F1"
              textColor="#E8F4FD"
              theme={{ colors: { text: "#E8F4FD", placeholder: "#8BACED" } }}
            />
            
            <TextInput
              label="Parent/Guardian Name"
              value={parentName}
              onChangeText={setParentName}
              style={styles.input}
              mode="outlined"
              outlineColor="#2D3748"
              activeOutlineColor="#6366F1"
              textColor="#E8F4FD"
              theme={{ colors: { text: "#E8F4FD", placeholder: "#8BACED" } }}
            />
            
            <TextInput
              label="Contact Number"
              value={contact}
              onChangeText={setContact}
              style={styles.input}
              mode="outlined"
              keyboardType="phone-pad"
              outlineColor="#2D3748"
              activeOutlineColor="#6366F1"
              textColor="#E8F4FD"
              theme={{ colors: { text: "#E8F4FD", placeholder: "#8BACED" } }}
            />

            <View style={styles.modalActions}>
              <Button
                mode="outlined"
                onPress={() => setModalVisible(false)}
                style={styles.cancelButton}
                labelStyle={styles.cancelButtonLabel}
              >
                Cancel
              </Button>
              <Button
                mode="contained"
                onPress={onAdd}
                style={[styles.saveButton, { backgroundColor: "#6366F1" }]}
                contentStyle={styles.saveButtonContent}
                labelStyle={styles.saveButtonLabel}
                icon="check"
              >
                Save Student
              </Button>
            </View>
          </ScrollView>
        </Modal>

        <Snackbar
          visible={snackbar.visible}
          onDismiss={() => setSnackbar({ ...snackbar, visible: false })}
          duration={3000}
          style={[styles.snackbar, { backgroundColor: "#1A1F36" }]}
          theme={{ colors: { surface: "#1A1F36" } }}
        >
          <Text style={{ color: "#E8F4FD" }}>{snackbar.message}</Text>
        </Snackbar>
      </Portal>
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
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 28,
    fontWeight: "800",
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: "#2D3748",
  },
  addButton: {
    borderRadius: 12,
    marginBottom: 24,
    elevation: 4,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  buttonLabel: {
    fontSize: 16,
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
    alignItems: "center",
    padding: 16,
  },
  studentInfo: {
    flex: 1,
    marginLeft: 16,
  },
  studentName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  studentDetails: {
    fontSize: 12,
    marginBottom: 2,
  },
  statusContainer: {
    flexDirection: "row",
    marginTop: 8,
    gap: 8,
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
  modal: {
    margin: 20,
    borderRadius: 20,
    maxHeight: "80%",
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    marginBottom: 16,
    borderRadius: 8,
  },
  rowInputs: {
    flexDirection: "row",
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  genderContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  genderButton: {
    flex: 1,
    borderRadius: 8,
  },
  genderButtonLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  modalActions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
    marginBottom: 8,
  },
  cancelButton: {
    flex: 1,
    borderRadius: 8,
    borderColor: "#8BACED",
  },
  cancelButtonLabel: {
    color: "#8BACED",
    fontSize: 14,
    fontWeight: "600",
  },
  saveButton: {
    flex: 2,
    borderRadius: 8,
  },
  saveButtonContent: {
    paddingVertical: 6,
  },
  saveButtonLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  snackbar: {
    borderRadius: 8,
  },
});