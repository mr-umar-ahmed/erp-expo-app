// data/demo.ts
export type Student = {
  id: string;
  name: string;
  roll: string;
  class: string;
  gender: "M" | "F";
  dob: string;
  section: string;
  contact: string;
  parentName: string;
  hostelRoom?: string | null;
  feesPaid?: boolean;
};

export type ExamRecord = {
  studentId: string;
  marks: Record<string, number>;
};

export const initialStudents: Student[] = [
  { id: "s1", name: "Aisha Khan", roll: "1001", class: "FYBSc", gender: "F", dob: "2004-08-13", section: "A", contact: "9876543210", parentName: "Naseem Khan", hostelRoom: null, feesPaid: false },
  { id: "s2", name: "Ravi Patel", roll: "1002", class: "SYBCom", gender: "M", dob: "2003-11-24", section: "B", contact: "9912234401", parentName: "Harish Patel", hostelRoom: "H-101", feesPaid: true },
  { id: "s3", name: "Meera Sharma", roll: "1003", class: "TYBA", gender: "F", dob: "2002-06-15", section: "C", contact: "9840012399", parentName: "Usha Sharma", hostelRoom: null, feesPaid: false },
  { id: "s4", name: "Abdul Rahman", roll: "1004", class: "FYBSc", gender: "M", dob: "2004-03-08", section: "A", contact: "9865464733", parentName: "Fatima Rahman", hostelRoom: null, feesPaid: true },
  { id: "s5", name: "Pooja Desai", roll: "1005", class: "SYBCom", gender: "F", dob: "2003-12-03", section: "B", contact: "9900887261", parentName: "Vijay Desai", hostelRoom: "H-102", feesPaid: false },
  { id: "s6", name: "Karan Singh", roll: "1006", class: "TYBA", gender: "M", dob: "2002-02-21", section: "C", contact: "9822244556", parentName: "Surinder Singh", hostelRoom: null, feesPaid: false },
  { id: "s7", name: "Riya Gupta", roll: "1007", class: "FYBSc", gender: "F", dob: "2004-09-19", section: "A", contact: "8932114551", parentName: "Sanjay Gupta", hostelRoom: null, feesPaid: true },
  { id: "s8", name: "Jatin Mehta", roll: "1008", class: "SYBCom", gender: "M", dob: "2003-04-17", section: "B", contact: "9931227882", parentName: "Govind Mehta", hostelRoom: "H-103", feesPaid: false },
  { id: "s9", name: "Divya Nair", roll: "1009", class: "TYBA", gender: "F", dob: "2002-07-22", section: "C", contact: "9367347712", parentName: "Uma Nair", hostelRoom: null, feesPaid: true },
  { id: "s10", name: "Aman Verma", roll: "1010", class: "FYBSc", gender: "M", dob: "2004-10-28", section: "A", contact: "8856124092", parentName: "Manju Verma", hostelRoom: "H-104", feesPaid: false },
];

export const initialHostelRooms = [
  { room: "H-101", capacity: 2, occupants: ["s2"] },
  { room: "H-102", capacity: 2, occupants: ["s5"] },
  { room: "H-103", capacity: 1, occupants: ["s8"] },
  { room: "H-104", capacity: 1, occupants: ["s10"] },
  { room: "H-105", capacity: 3, occupants: [] },
];

export const initialExams: ExamRecord[] = [
  { studentId: "s1", marks: { Maths: 78, English: 65, Physics: 71 } },
  { studentId: "s2", marks: { Maths: 88, English: 74, Chemistry: 69 } },
  { studentId: "s3", marks: { Maths: 60, English: 58, History: 76 } },
  { studentId: "s4", marks: { Maths: 32, English: 42, Physics: 36 } },
  { studentId: "s5", marks: { Maths: 54, English: 63, Commerce: 81 } },
  { studentId: "s6", marks: { Maths: 44, English: 41, History: 59 } },
  { studentId: "s7", marks: { Maths: 91, English: 79, Physics: 85 } },
  { studentId: "s8", marks: { Maths: 36, English: 40, Commerce: 68 } },
  { studentId: "s9", marks: { Maths: 70, English: 78, History: 69 } },
  { studentId: "s10", marks: { Maths: 48, English: 55, Physics: 51 } },
];
