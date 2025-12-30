import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Title, TextInput, Button, Text, useTheme, Card } from "react-native-paper";
import { useData } from "../context/DataContext";
import { NotificationModal } from "../components/NotificationModal";

export default function ExamsScreen() {
  const { students, exams, currentUser, enterMarks } = useData();
  const theme = useTheme();

  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(
    currentUser?.role === "student" ? currentUser.id! : null
  );
  const [subject, setSubject] = useState("");
  const [marksVal, setMarksVal] = useState("");
  const [notif, setNotif] = useState<{ visible: boolean; message: string }>({ visible: false, message: "" });

  // Calculate statistics
  const totalExams = exams.length;
  const averageMarks = exams.reduce((acc, exam) => {
    const marks = Object.values(exam.marks);
    if (marks.length === 0) return acc;
    return acc + marks.reduce((sum, mark) => sum + mark, 0) / marks.length;
  }, 0) / (totalExams || 1);

  const handleSave = () => {
    if (!selectedStudentId || !subject.trim() || !marksVal.trim()) {
      setNotif({ visible: true, message: "Fill all fields to save marks (Demo)" });
      return;
    }

    const marksNumber = Number(marksVal);
    if (isNaN(marksNumber) || marksNumber < 0 || marksNumber > 100) {
      setNotif({ visible: true, message: "Marks must be a number between 0 and 100." });
      return;
    }

    const existing = exams.find(e => e.studentId === selectedStudentId);
    enterMarks(
      selectedStudentId,
      existing ? { ...existing.marks, [subject.trim()]: marksNumber } : { [subject.trim()]: marksNumber }
    );

    setNotif({ visible: true, message: "Saved marks to demo data." });
    setSubject("");
    setMarksVal("");
  };

  const marksForSelected = selectedStudentId ? exams.find(e => e.studentId === selectedStudentId)?.marks ?? {} : {};
  const selectedStudent = selectedStudentId ? students.find(s => s.id === selectedStudentId) : null;

  const getGrade = (marks: number) => {
    if (marks >= 90) return { grade: "A+", color: "#10B981" };
    if (marks >= 80) return { grade: "A", color: "#22C55E" };
    if (marks >= 70) return { grade: "B+", color: "#84CC16" };
    if (marks >= 60) return { grade: "B", color: "#EAB308" };
    if (marks >= 50) return { grade: "C", color: "#F59E0B" };
    if (marks >= 40) return { grade: "D", color: "#F97316" };
    return { grade: "F", color: "#EF4444" };
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: "#0A0F24" }]}>
      <View style={styles.header}>
        <Title style={[styles.title, { color: "#E8F4FD" }]}>Exam Management</Title>
        <Text style={[styles.subtitle, { color: "#8BACED" }]}>
          {currentUser?.role === "faculty" ? "Enter and view student marks" : "View your marks and performance"}
        </Text>
      </View>

      {/* Stats Overview */}
      <View style={styles.statsContainer}>
        <Card style={[styles.statCard, { backgroundColor: "#1A1F36" }]}>
          <Card.Content style={styles.statContent}>
            <Text style={[styles.statIcon, { color: "#6366F1" }]}>📊</Text>
            <Text style={[styles.statNumber, { color: "#E8F4FD" }]}>{totalExams}</Text>
            <Text style={[styles.statLabel, { color: "#8BACED" }]}>Exams Recorded</Text>
          </Card.Content>
        </Card>
        
        <Card style={[styles.statCard, { backgroundColor: "#1A1F36" }]}>
          <Card.Content style={styles.statContent}>
            <Text style={[styles.statIcon, { color: "#10B981" }]}>⭐</Text>
            <Text style={[styles.statNumber, { color: "#E8F4FD" }]}>{Math.round(averageMarks)}%</Text>
            <Text style={[styles.statLabel, { color: "#8BACED" }]}>Avg Marks</Text>
          </Card.Content>
        </Card>
      </View>

      {currentUser?.role === "faculty" && (
        <>
          <Title style={[styles.sectionTitle, { color: "#E8F4FD" }]}>Select Student</Title>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.studentsScroll}>
            <View style={styles.studentsContainer}>
              {students.map(s => (
                <Card
                  key={s.id}
                  style={[
                    styles.studentCard,
                    { backgroundColor: "#1A1F36" },
                    selectedStudentId === s.id && { borderColor: "#6366F1", borderWidth: 2 },
                  ]}
                  onPress={() => setSelectedStudentId(s.id)}
                >
                  <Card.Content style={styles.studentCardContent}>
                    <View style={styles.studentAvatar}>
                      <Text style={[styles.avatarText, { color: "#E8F4FD" }]}>
                        {s.name.split(' ').map(n => n[0]).join('')}
                      </Text>
                    </View>
                    <Text style={[styles.studentName, { color: "#E8F4FD" }]} numberOfLines={1}>
                      {s.name}
                    </Text>
                    <Text style={[styles.studentRoll, { color: "#8BACED" }]}>
                      {s.roll}
                    </Text>
                  </Card.Content>
                </Card>
              ))}
            </View>
          </ScrollView>
        </>
      )}

      {currentUser?.role === "student" && (
        <Card style={[styles.currentStudentCard, { backgroundColor: "#1A1F36" }]}>
          <Card.Content style={styles.currentStudentContent}>
            <Text style={[styles.currentStudentText, { color: "#8BACED" }]}>
              Viewing marks for: <Text style={{ color: "#6366F1", fontWeight: "600" }}>{selectedStudent?.name}</Text>
            </Text>
          </Card.Content>
        </Card>
      )}

      {currentUser?.role === "faculty" && selectedStudentId && (
        <Card style={[styles.inputCard, { backgroundColor: "#1A1F36" }]}>
          <Card.Content>
            <Title style={[styles.inputTitle, { color: "#E8F4FD" }]}>
              Enter Marks for {selectedStudent?.name}
            </Title>
            
            <TextInput
              label="Subject Name"
              value={subject}
              onChangeText={setSubject}
              style={styles.input}
              mode="outlined"
              outlineColor="#2D3748"
              activeOutlineColor="#6366F1"
              textColor="#E8F4FD"
              theme={{ colors: { text: "#E8F4FD", placeholder: "#8BACED" } }}
              left={<TextInput.Icon icon="book" color="#8BACED" />}
            />
            
            <TextInput
              label="Marks (0-100)"
              value={marksVal}
              onChangeText={setMarksVal}
              keyboardType="numeric"
              style={styles.input}
              mode="outlined"
              outlineColor="#2D3748"
              activeOutlineColor="#6366F1"
              textColor="#E8F4FD"
              theme={{ colors: { text: "#E8F4FD", placeholder: "#8BACED" } }}
              left={<TextInput.Icon icon="numeric" color="#8BACED" />}
            />
            
            <Button
              mode="contained"
              onPress={handleSave}
              style={[styles.saveButton, { backgroundColor: "#6366F1" }]}
              contentStyle={styles.saveButtonContent}
              labelStyle={styles.saveButtonLabel}
              icon="content-save"
            >
              Save Marks
            </Button>
          </Card.Content>
        </Card>
      )}

      {/* Marks Display */}
      <Title style={[styles.sectionTitle, { color: "#E8F4FD", marginTop: 24 }]}>
        {selectedStudent ? `${selectedStudent.name}'s Marks` : "Marks Overview"}
      </Title>

      {Object.keys(marksForSelected).length === 0 ? (
        <Card style={[styles.emptyCard, { backgroundColor: "#1A1F36" }]}>
          <Card.Content style={styles.emptyContent}>
            <Text style={[styles.emptyIcon, { color: "#8BACED" }]}>📝</Text>
            <Text style={[styles.emptyText, { color: "#8BACED" }]}>
              No marks recorded {selectedStudent ? `for ${selectedStudent.name}` : ""}
            </Text>
          </Card.Content>
        </Card>
      ) : (
        <View style={styles.marksGrid}>
          {Object.entries(marksForSelected).map(([sub, m]) => {
            const { grade, color } = getGrade(m);
            return (
              <Card key={sub} style={[styles.markCard, { backgroundColor: "#1A1F36" }]}>
                <Card.Content style={styles.markContent}>
                  <View style={styles.subjectHeader}>
                    <Text style={[styles.subjectName, { color: "#E8F4FD" }]} numberOfLines={1}>
                      {sub}
                    </Text>
                    <View style={[styles.gradeBadge, { backgroundColor: `${color}20` }]}>
                      <Text style={[styles.gradeText, { color }]}>{grade}</Text>
                    </View>
                  </View>
                  <View style={styles.marksContainer}>
                    <Text style={[styles.marksValue, { color }]}>{m}%</Text>
                    <View style={styles.progressBar}>
                      <View 
                        style={[
                          styles.progressFill, 
                          { 
                            width: `${m}%`,
                            backgroundColor: color
                          }
                        ]} 
                      />
                    </View>
                  </View>
                  <Text style={[styles.performanceText, { color: "#8BACED" }]}>
                    {m >= 40 ? "✅ Pass" : "❌ Fail"}
                  </Text>
                </Card.Content>
              </Card>
            );
          })}
        </View>
      )}

      <NotificationModal
        visible={notif.visible}
        onDismiss={() => setNotif({ visible: false, message: "" })}
        title="Exam Marks"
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
  statsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    borderRadius: 12,
    elevation: 2,
  },
  statContent: {
    alignItems: "center",
    padding: 16,
  },
  statIcon: {
    fontSize: 20,
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 18,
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
  studentsScroll: {
    marginBottom: 20,
  },
  studentsContainer: {
    flexDirection: "row",
    gap: 12,
    paddingRight: 16,
  },
  studentCard: {
    width: 120,
    borderRadius: 12,
    elevation: 2,
  },
  studentCardContent: {
    alignItems: "center",
    padding: 12,
  },
  studentAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#6366F1",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  avatarText: {
    fontSize: 14,
    fontWeight: "600",
  },
  studentName: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 2,
  },
  studentRoll: {
    fontSize: 10,
    textAlign: "center",
  },
  currentStudentCard: {
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
  },
  currentStudentContent: {
    padding: 16,
  },
  currentStudentText: {
    fontSize: 14,
    textAlign: "center",
  },
  inputCard: {
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
  },
  inputTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
    textAlign: "center",
  },
  input: {
    marginBottom: 16,
    borderRadius: 8,
  },
  saveButton: {
    borderRadius: 8,
    elevation: 2,
  },
  saveButtonContent: {
    paddingVertical: 6,
  },
  saveButtonLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  emptyCard: {
    borderRadius: 12,
    elevation: 2,
  },
  emptyContent: {
    alignItems: "center",
    padding: 40,
  },
  emptyIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 14,
    textAlign: "center",
  },
  marksGrid: {
    gap: 12,
  },
  markCard: {
    borderRadius: 12,
    elevation: 2,
  },
  markContent: {
    padding: 16,
  },
  subjectHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  subjectName: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
  },
  gradeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  gradeText: {
    fontSize: 10,
    fontWeight: "700",
  },
  marksContainer: {
    marginBottom: 8,
  },
  marksValue: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: "#2D3748",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
  },
  performanceText: {
    fontSize: 12,
    fontWeight: "600",
  },
});