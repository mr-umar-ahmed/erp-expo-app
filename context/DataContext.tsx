import React, { createContext, useContext, useState, ReactNode } from "react";
import { initialStudents, initialHostelRooms, initialExams, Student, ExamRecord } from "../constants/demoData";

type UserRole = "admin" | "faculty" | "student";

type User = {
  id: string;
  role: UserRole;
  name: string;
};

type DataContextType = {
  currentUser: User | null;
  students: Student[];
  exams: ExamRecord[];
  hostelRooms: { room: string; capacity: number; occupants: string[] }[];
  login: (role: UserRole, password: string) => boolean;
  logout: () => void;
  addStudent: (student: Omit<Student, "id">) => void;
  payFees: (studentId: string) => void;
  allocateRoom: (studentId: string, room: string) => boolean;
  enterMarks: (studentId: string, marks: Record<string, number>) => void;
};

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [hostelRooms, setHostelRooms] = useState(initialHostelRooms);
  const [exams, setExams] = useState<ExamRecord[]>(initialExams);

  const login = (role: UserRole, password: string) => {
    if (password !== "1234") return false;
    // For demo, assign first student as user if role is student
    let user: User | null = null;
    if (role === "student" && students.length > 0) {
      user = { id: students[0].id, role, name: students[0].name };
    } else {
      user = { id: role + "-1", role, name: role.charAt(0).toUpperCase() + role.slice(1) };
    }
    setCurrentUser(user);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const addStudent = (studentData: Omit<Student, "id">) => {
    const newStudent: Student = {
      ...studentData,
      id: "s" + (students.length + 1),
    };
    setStudents(prev => [...prev, newStudent]);
  };

  const payFees = (studentId: string) => {
    setStudents(prev =>
      prev.map(s => (s.id === studentId ? { ...s, feesPaid: true } : s))
    );
  };

  const allocateRoom = (studentId: string, room: string) => {
    // Check room capacity
    const roomIndex = hostelRooms.findIndex(r => r.room === room);
    if (roomIndex === -1) return false;

    const roomData = hostelRooms[roomIndex];
    if (roomData.occupants.length >= roomData.capacity) return false;

    // Remove student from any other room
    const updatedRooms = hostelRooms.map(r => {
      if (r.occupants.includes(studentId)) {
        return { ...r, occupants: r.occupants.filter(id => id !== studentId) };
      }
      return r;
    });

    updatedRooms[roomIndex].occupants.push(studentId);

    setHostelRooms(updatedRooms);

    // Update student hostelRoom
    setStudents(prev =>
      prev.map(s => (s.id === studentId ? { ...s, hostelRoom: room } : s))
    );

    return true;
  };

  const enterMarks = (studentId: string, marks: Record<string, number>) => {
    setExams(prev => {
      const existingIndex = prev.findIndex(e => e.studentId === studentId);
      if (existingIndex >= 0) {
        // overwrite marks for student
        const updated = [...prev];
        updated[existingIndex] = { studentId, marks };
        return updated;
      } else {
        return [...prev, { studentId, marks }];
      }
    });
  };

  const value: DataContextType = {
    currentUser,
    students,
    exams,
    hostelRooms,
    login,
    logout,
    addStudent,
    payFees,
    allocateRoom,
    enterMarks
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within DataProvider");
  }
  return context;
};
