"use client";
// ============================================================
// HMIS In-Memory Data Store (Client-side state management)
// In a production system this would be backed by a real database
// ============================================================
import {
  User, Patient, TriageRecord, Consultation, PharmacyOrder,
  LabOrder, Drug, Requisition
} from "./types";

// ============================================================
// USERS
// ============================================================
export const MOCK_USERS: User[] = [
  { id: "u1", name: "Admin User", role: "admin", email: "admin@hmis.go.ke", phone: "0700000001", department: "Administration", isActive: true, createdAt: "2024-01-01" },
  { id: "u2", name: "Nurse Jane Wambui", role: "triage", email: "triage@hmis.go.ke", phone: "0700000002", department: "Triage", isActive: true, createdAt: "2024-01-02" },
  { id: "u3", name: "Dr. James Kariuki", role: "doctor", email: "doctor@hmis.go.ke", phone: "0700000003", department: "General Medicine", isActive: true, createdAt: "2024-01-03" },
  { id: "u4", name: "Pharmacist Grace Mwangi", role: "pharmacist", email: "pharmacy@hmis.go.ke", phone: "0700000004", department: "Pharmacy", isActive: true, createdAt: "2024-01-04" },
  { id: "u5", name: "Lab Tech Peter Otieno", role: "lab_technician", email: "lab@hmis.go.ke", phone: "0700000005", department: "Laboratory", isActive: true, createdAt: "2024-01-05" },
  { id: "u6", name: "Dr. Mary Njeri", role: "doctor", email: "doctor2@hmis.go.ke", phone: "0700000006", department: "Paediatrics", isActive: true, createdAt: "2024-01-06" },
];

// ============================================================
// PATIENTS
// ============================================================
export const MOCK_PATIENTS: Patient[] = [
  {
    id: "p1", patientNumber: "OP-2024-0001", firstName: "John", lastName: "Kamau",
    dateOfBirth: "1985-06-15", age: 39, gender: "Male", maritalStatus: "Married",
    nationalId: "12345678", phone: "0711111111", address: "Nairobi, Kenya",
    nextOfKin: "Mary Kamau", nextOfKinPhone: "0722222222",
    bloodGroup: "A+", allergies: "Penicillin", category: "Outpatient",
    insuranceProvider: "NHIF", insuranceNumber: "NHIF-12345678",
    registeredAt: "2024-04-10T08:00:00", registeredBy: "Nurse Jane Wambui"
  },
  {
    id: "p2", patientNumber: "OP-2024-0002", firstName: "Faith", lastName: "Achieng",
    dateOfBirth: "1992-03-22", age: 32, gender: "Female", maritalStatus: "Single",
    nationalId: "98765432", phone: "0733333333", address: "Kisumu, Kenya",
    nextOfKin: "Tom Achieng", nextOfKinPhone: "0744444444",
    bloodGroup: "O+", allergies: "None", category: "Outpatient",
    registeredAt: "2024-04-10T09:15:00", registeredBy: "Nurse Jane Wambui"
  },
  {
    id: "p3", patientNumber: "IP-2024-0001", firstName: "Samuel", lastName: "Mutua",
    dateOfBirth: "1970-11-30", age: 53, gender: "Male", maritalStatus: "Married",
    nationalId: "55566677", phone: "0755555555", address: "Machakos, Kenya",
    nextOfKin: "Rose Mutua", nextOfKinPhone: "0766666666",
    bloodGroup: "B+", allergies: "Sulfa drugs", category: "Inpatient",
    insuranceProvider: "AAR", insuranceNumber: "AAR-99001122",
    registeredAt: "2024-04-09T14:00:00", registeredBy: "Nurse Jane Wambui"
  },
  {
    id: "p4", patientNumber: "EM-2024-0001", firstName: "Alice", lastName: "Njoroge",
    dateOfBirth: "2010-07-05", age: 14, gender: "Female", maritalStatus: "Single",
    nationalId: "N/A", phone: "0777777777", address: "Nyeri, Kenya",
    nextOfKin: "Peter Njoroge", nextOfKinPhone: "0788888888",
    bloodGroup: "AB-", allergies: "None", category: "Emergency",
    registeredAt: "2024-04-13T07:30:00", registeredBy: "Nurse Jane Wambui"
  },
];

// ============================================================
// TRIAGE RECORDS
// ============================================================
export const MOCK_TRIAGE: TriageRecord[] = [
  {
    id: "t1", patientId: "p1", patientName: "John Kamau", patientNumber: "OP-2024-0001",
    bloodPressure: "140/90", pulse: 88, temperature: 37.2, respiratoryRate: 18,
    oxygenSaturation: 98, weight: 78, height: 175, bmi: 25.5,
    chiefComplaint: "Headache and dizziness for 3 days",
    priority: "Urgent", status: "Seen",
    triageNurse: "Nurse Jane Wambui", assignedDoctor: "Dr. James Kariuki",
    visitDate: "2024-04-13T08:30:00", notes: "Patient reports persistent headache"
  },
  {
    id: "t2", patientId: "p2", patientName: "Faith Achieng", patientNumber: "OP-2024-0002",
    bloodPressure: "110/70", pulse: 72, temperature: 36.8, respiratoryRate: 16,
    oxygenSaturation: 99, weight: 60, height: 162, bmi: 22.9,
    chiefComplaint: "Abdominal pain",
    priority: "Less Urgent", status: "In Progress",
    triageNurse: "Nurse Jane Wambui",
    visitDate: "2024-04-13T09:00:00"
  },
  {
    id: "t3", patientId: "p4", patientName: "Alice Njoroge", patientNumber: "EM-2024-0001",
    bloodPressure: "90/60", pulse: 120, temperature: 39.5, respiratoryRate: 28,
    oxygenSaturation: 92, weight: 42, height: 155, bmi: 17.5,
    chiefComplaint: "High fever, difficulty breathing",
    priority: "Immediate", status: "In Progress",
    triageNurse: "Nurse Jane Wambui", assignedDoctor: "Dr. Mary Njeri",
    visitDate: "2024-04-13T07:35:00", notes: "Critical - needs immediate attention"
  },
];

// ============================================================
// CONSULTATIONS
// ============================================================
export const MOCK_CONSULTATIONS: Consultation[] = [
  {
    id: "c1", patientId: "p1", patientName: "John Kamau", patientNumber: "OP-2024-0001",
    triageId: "t1", doctorId: "u3", doctorName: "Dr. James Kariuki",
    consultationDate: "2024-04-13T10:00:00", status: "Completed",
    chiefComplaint: "Headache and dizziness for 3 days",
    historyOfPresentIllness: "Patient presents with 3-day history of persistent headache and dizziness. No prior episodes.",
    physicalExamination: "BP 140/90, HR 88, alert and oriented. No focal neurological deficits.",
    diagnoses: [
      { icdCode: "I10", description: "Essential (primary) hypertension", type: "Primary" }
    ],
    prescriptions: [
      { id: "rx1", drugName: "Amlodipine", dosage: "5mg", frequency: "Once daily", duration: "30 days", route: "Oral", quantity: 30, instructions: "Take in the morning" },
      { id: "rx2", drugName: "Aspirin", dosage: "100mg", frequency: "Once daily", duration: "30 days", route: "Oral", quantity: 30, instructions: "Take after meals" }
    ],
    labRequests: [
      { id: "lr1", testName: "Full Blood Count", testCode: "FBC", urgency: "Routine", specimen: "Venous blood" },
      { id: "lr2", testName: "Urea, Electrolytes & Creatinine", testCode: "UEC", urgency: "Routine", specimen: "Venous blood" }
    ],
    clinicalNotes: "Patient diagnosed with hypertension. Started on antihypertensive therapy. Follow up in 2 weeks.",
    followUpDate: "2024-04-27"
  },
];

// ============================================================
// PHARMACY ORDERS
// ============================================================
export const MOCK_PHARMACY_ORDERS: PharmacyOrder[] = [
  {
    id: "po1", consultationId: "c1", patientId: "p1",
    patientName: "John Kamau", patientNumber: "OP-2024-0001",
    doctorName: "Dr. James Kariuki",
    prescriptions: [
      { id: "rx1", drugName: "Amlodipine", dosage: "5mg", frequency: "Once daily", duration: "30 days", route: "Oral", quantity: 30 },
      { id: "rx2", drugName: "Aspirin", dosage: "100mg", frequency: "Once daily", duration: "30 days", route: "Oral", quantity: 30 }
    ],
    status: "Pending", createdAt: "2024-04-13T10:30:00"
  },
];

// ============================================================
// LAB ORDERS
// ============================================================
export const MOCK_LAB_ORDERS: LabOrder[] = [
  {
    id: "lo1", consultationId: "c1", patientId: "p1",
    patientName: "John Kamau", patientNumber: "OP-2024-0001",
    doctorName: "Dr. James Kariuki",
    tests: [
      { id: "lr1", testName: "Full Blood Count", testCode: "FBC", urgency: "Routine", specimen: "Venous blood" },
      { id: "lr2", testName: "Urea, Electrolytes & Creatinine", testCode: "UEC", urgency: "Routine", specimen: "Venous blood" }
    ],
    status: "Sample Collected",
    sampleCollectedBy: "Lab Tech Peter Otieno",
    sampleCollectedAt: "2024-04-13T11:00:00",
    createdAt: "2024-04-13T10:35:00"
  },
];

// ============================================================
// DRUGS
// ============================================================
export const MOCK_DRUGS: Drug[] = [
  {
    id: "d1", code: "AML-5", genericName: "Amlodipine", brandName: "Norvasc",
    category: "Antihypertensive", formulation: "Tablet", strength: "5mg",
    unitOfMeasure: "Tablet", manufacturer: "Pfizer", supplier: "KEMSA",
    unitPrice: 15, currentStock: 500, reorderLevel: 100, maximumStock: 1000,
    expiryDate: "2026-12-31", batchNumber: "B2024-001", storageLocation: "Shelf A1",
    status: "In Stock", addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-01"
  },
  {
    id: "d2", code: "ASP-100", genericName: "Aspirin", brandName: "Disprin",
    category: "Analgesic", formulation: "Tablet", strength: "100mg",
    unitOfMeasure: "Tablet", manufacturer: "Bayer", supplier: "KEMSA",
    unitPrice: 5, currentStock: 80, reorderLevel: 100, maximumStock: 500,
    expiryDate: "2025-06-30", batchNumber: "B2024-002", storageLocation: "Shelf A2",
    status: "Low Stock", addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-01"
  },
  {
    id: "d3", code: "AMX-500", genericName: "Amoxicillin", brandName: "Amoxil",
    category: "Antibiotic", formulation: "Capsule", strength: "500mg",
    unitOfMeasure: "Capsule", manufacturer: "GSK", supplier: "KEMSA",
    unitPrice: 20, currentStock: 300, reorderLevel: 50, maximumStock: 600,
    expiryDate: "2025-12-31", batchNumber: "B2024-003", storageLocation: "Shelf B1",
    status: "In Stock", addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-01"
  },
  {
    id: "d4", code: "MET-500", genericName: "Metformin", brandName: "Glucophage",
    category: "Antidiabetic", formulation: "Tablet", strength: "500mg",
    unitOfMeasure: "Tablet", manufacturer: "Merck", supplier: "KEMSA",
    unitPrice: 18, currentStock: 0, reorderLevel: 100, maximumStock: 800,
    expiryDate: "2026-03-31", batchNumber: "B2024-004", storageLocation: "Shelf B2",
    status: "Out of Stock", addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-05"
  },
  {
    id: "d5", code: "PCM-500", genericName: "Paracetamol", brandName: "Panadol",
    category: "Analgesic", formulation: "Tablet", strength: "500mg",
    unitOfMeasure: "Tablet", manufacturer: "GlaxoSmithKline", supplier: "KEMSA",
    unitPrice: 3, currentStock: 1200, reorderLevel: 200, maximumStock: 2000,
    expiryDate: "2026-06-30", batchNumber: "B2024-005", storageLocation: "Shelf A3",
    status: "In Stock", addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-01"
  },
  {
    id: "d6", code: "ART-20", genericName: "Artemether/Lumefantrine", brandName: "Coartem",
    category: "Antiparasitic", formulation: "Tablet", strength: "20/120mg",
    unitOfMeasure: "Tablet", manufacturer: "Novartis", supplier: "KEMSA",
    unitPrice: 45, currentStock: 150, reorderLevel: 50, maximumStock: 400,
    expiryDate: "2025-09-30", batchNumber: "B2024-006", storageLocation: "Shelf C1",
    status: "In Stock", addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-01"
  },
  {
    id: "d7", code: "ORS-PKT", genericName: "Oral Rehydration Salts", brandName: "ORS",
    category: "Other", formulation: "Syrup", strength: "1 sachet",
    unitOfMeasure: "Sachet", manufacturer: "UNICEF", supplier: "KEMSA",
    unitPrice: 10, currentStock: 45, reorderLevel: 50, maximumStock: 300,
    expiryDate: "2026-01-31", batchNumber: "B2024-007", storageLocation: "Shelf D1",
    status: "Low Stock", addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-08"
  },
  {
    id: "d8", code: "NIF-10", genericName: "Nifedipine", brandName: "Adalat",
    category: "Antihypertensive", formulation: "Tablet", strength: "10mg",
    unitOfMeasure: "Tablet", manufacturer: "Bayer", supplier: "KEMSA",
    unitPrice: 25, currentStock: 200, reorderLevel: 50, maximumStock: 500,
    expiryDate: "2025-10-31", batchNumber: "B2024-008", storageLocation: "Shelf A4",
    status: "In Stock", addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-01"
  },
];

// ============================================================
// REQUISITIONS
// ============================================================
export const MOCK_REQUISITIONS: Requisition[] = [
  {
    id: "req1", requisitionNumber: "REQ-2024-0001", type: "Drug",
    department: "Pharmacy", requestedBy: "Pharmacist Grace Mwangi",
    requestedAt: "2024-04-10T09:00:00", status: "Approved",
    items: [
      { id: "ri1", drugId: "d2", itemName: "Aspirin 100mg", itemCode: "ASP-100", requestedQuantity: 500, approvedQuantity: 500, unitOfMeasure: "Tablet", reason: "Low stock" },
      { id: "ri2", drugId: "d4", itemName: "Metformin 500mg", itemCode: "MET-500", requestedQuantity: 400, approvedQuantity: 400, unitOfMeasure: "Tablet", reason: "Stock out" },
    ],
    approvedBy: "Admin User", approvedAt: "2024-04-11T10:00:00",
    notes: "Urgent - stock out situation"
  },
  {
    id: "req2", requisitionNumber: "REQ-2024-0002", type: "Drug",
    department: "Pharmacy", requestedBy: "Pharmacist Grace Mwangi",
    requestedAt: "2024-04-13T08:00:00", status: "Submitted",
    items: [
      { id: "ri3", drugId: "d7", itemName: "ORS Sachets", itemCode: "ORS-PKT", requestedQuantity: 200, unitOfMeasure: "Sachet", reason: "Running low" },
    ],
    notes: "Routine monthly requisition"
  },
  {
    id: "req3", requisitionNumber: "REQ-2024-0003", type: "Supplies",
    department: "Laboratory", requestedBy: "Lab Tech Peter Otieno",
    requestedAt: "2024-04-12T11:00:00", status: "Draft",
    items: [
      { id: "ri4", itemName: "Gloves (Box)", requestedQuantity: 10, unitOfMeasure: "Box", reason: "Monthly supply" },
      { id: "ri5", itemName: "Specimen Tubes", requestedQuantity: 100, unitOfMeasure: "Pack", reason: "Running low" },
    ],
    notes: "Lab supplies monthly requisition"
  },
];
