"use client";
// ============================================================
// HMIS In-Memory Data Store (Client-side state management)
// In a production system this would be backed by a real database
// ============================================================
import {
  User, Patient, TriageRecord, Consultation, PharmacyOrder,
  LabOrder, Drug, Requisition, Invoice, SystemSettings,
  InsuranceProvider, RadiologyOrder, NutritionItem, NutritionPlan, StoreItem
} from "./types";

// ============================================================
// USERS
// ============================================================
export const MOCK_USERS: User[] = [
  { id: "u1", name: "Admin User", role: "admin", email: "admin@hmis.go.ke", phone: "0700000001", department: "Administration", isActive: true, createdAt: "2024-01-01" },
  { id: "u2", name: "Nurse Jane Wambui", role: "triage", email: "triage@hmis.go.ke", phone: "0700000002", department: "Triage", isActive: true, createdAt: "2024-01-02" },
  { id: "u3", name: "Dr. James Kariuki", role: "doctor", email: "doctor@hmis.go.ke", phone: "0700000003", department: "General Medicine", specialty: "General", isActive: true, createdAt: "2024-01-03" },
  { id: "u4", name: "Pharmacist Grace Mwangi", role: "pharmacist", email: "pharmacy@hmis.go.ke", phone: "0700000004", department: "Pharmacy", isActive: true, createdAt: "2024-01-04" },
  { id: "u5", name: "Lab Tech Peter Otieno", role: "lab_technician", email: "lab@hmis.go.ke", phone: "0700000005", department: "Laboratory", isActive: true, createdAt: "2024-01-05" },
  { id: "u6", name: "Dr. Mary Njeri", role: "doctor", email: "doctor2@hmis.go.ke", phone: "0700000006", department: "Paediatrics", specialty: "General", isActive: true, createdAt: "2024-01-06" },
  { id: "u7", name: "Nurse Faith Kemunto", role: "nurse", email: "nurse1@hmis.go.ke", phone: "0700000007", department: "Ward 1", isActive: true, createdAt: "2024-01-07" },
  { id: "u8", name: "Nurse Assistant David Koech", role: "nurse_assistant", email: "nurseasst@hmis.go.ke", phone: "0700000008", department: "Ward 1", isActive: true, createdAt: "2024-01-08" },
  { id: "u9", name: "Physio Alex Odhiambo", role: "physiotherapist", email: "physio@hmis.go.ke", phone: "0700000009", department: "Physiotherapy", isActive: true, createdAt: "2024-01-09" },
  { id: "u10", name: "Dr. Sam Ouma", role: "ortho_trauma", email: "ortho@hmis.go.ke", phone: "0700000010", department: "Ortho & Trauma", specialty: "Ortho & Trauma", isActive: true, createdAt: "2024-01-10" },
  { id: "u11", name: "OT Sarah Wanyama", role: "occ_therapist", email: "ot@hmis.go.ke", phone: "0700000011", department: "Occupational Therapy", isActive: true, createdAt: "2024-01-11" },
  { id: "u12", name: "Nutritionist Grace Juma", role: "nutritionist", email: "nutrition@hmis.go.ke", phone: "0700000012", department: "Nutrition", isActive: true, createdAt: "2024-01-12" },
  { id: "u13", name: "Radiology Tech John Maina", role: "radiology", email: "radio@hmis.go.ke", phone: "0700000013", department: "Radiology", isActive: true, createdAt: "2024-01-13" },
  { id: "u14", name: "X-Ray Tech Paul Kitng'", role: "xray", email: "xray@hmis.go.ke", phone: "0700000014", department: "X-Ray", isActive: true, createdAt: "2024-01-14" },
  { id: "u15", name: "Front Office Mary Atieno", role: "front_office", email: "front@hmis.go.ke", phone: "0700000015", department: "Front Office", isActive: true, createdAt: "2024-01-15" },
  { id: "u16", name: "Claims Officer Peter Ndegwa", role: "claims", email: "claims@hmis.go.ke", phone: "0700000016", department: "Claims", isActive: true, createdAt: "2024-01-16" },
  { id: "u17", name: "Procurement Joseph Kamau", role: "procurement", email: "procure@hmis.go.ke", phone: "0700000017", department: "Procurement", isActive: true, createdAt: "2024-01-17" },
  { id: "u18", name: "Store Keeper Francis Muiru", role: "store", email: "store@hmis.go.ke", phone: "0700000018", department: "Store", isActive: true, createdAt: "2024-01-18" },
];

// ============================================================
// PATIENTS
// ============================================================
export const MOCK_PATIENTS: Patient[] = [
  {
    id: "p1", patientNumber: "OP-2026-0001", firstName: "John", lastName: "Kamau",
    dateOfBirth: "1985-06-15", age: 39, gender: "Male", maritalStatus: "Married",
    nationalId: "12345678", phone: "0711111111", address: "Nairobi, Kenya",
    nextOfKin: "Mary Kamau", nextOfKinPhone: "0722222222",
    bloodGroup: "A+", allergies: "Penicillin", category: "Outpatient",
    clinicCategory: "General", assignedDoctor: "u3", assignedDoctorName: "Dr. James Kariuki", tokenNumber: "A001",
    insuranceProvider: "NHIF", insuranceNumber: "NHIF-12345678",
    visitDate: "2026-04-13", registeredAt: "2026-04-13T08:00:00", registeredBy: "Front Office Mary Atieno"
  },
  {
    id: "p2", patientNumber: "OP-2026-0002", firstName: "Faith", lastName: "Achieng",
    dateOfBirth: "1992-03-22", age: 32, gender: "Female", maritalStatus: "Single",
    nationalId: "98765432", phone: "0733333333", address: "Kisumu, Kenya",
    nextOfKin: "Tom Achieng", nextOfKinPhone: "0744444444",
    bloodGroup: "O+", allergies: "None", category: "Outpatient",
    clinicCategory: "Ortho & Trauma", assignedDoctor: "u10", assignedDoctorName: "Dr. Sam Ouma", tokenNumber: "A002",
    visitDate: "2026-04-13", registeredAt: "2026-04-13T09:15:00", registeredBy: "Front Office Mary Atieno"
  },
  {
    id: "p3", patientNumber: "IP-2026-0001", firstName: "Samuel", lastName: "Mutua",
    dateOfBirth: "1970-11-30", age: 53, gender: "Male", maritalStatus: "Married",
    nationalId: "55566677", phone: "0755555555", address: "Machakos, Kenya",
    nextOfKin: "Rose Mutua", nextOfKinPhone: "0766666666",
    bloodGroup: "B+", allergies: "Sulfa drugs", category: "Inpatient",
    clinicCategory: "General",
    insuranceProvider: "AAR", insuranceNumber: "AAR-99001122",
    visitDate: "2026-04-12", registeredAt: "2026-04-12T14:00:00", registeredBy: "Front Office Mary Atieno"
  },
  {
    id: "p4", patientNumber: "EM-2026-0001", firstName: "Alice", lastName: "Njoroge",
    dateOfBirth: "2010-07-05", age: 14, gender: "Female", maritalStatus: "Single",
    nationalId: "N/A", phone: "0777777777", address: "Nyeri, Kenya",
    nextOfKin: "Peter Njoroge", nextOfKinPhone: "0788888888",
    bloodGroup: "AB-", allergies: "None", category: "Emergency",
    clinicCategory: "General", assignedDoctor: "u6", assignedDoctorName: "Dr. Mary Njeri",
    visitDate: "2026-04-13", registeredAt: "2026-04-13T07:30:00", registeredBy: "Front Office Mary Atieno"
  },
  {
    id: "p5", patientNumber: "OP-2026-0003", firstName: "Robert", lastName: "Mbugua",
    dateOfBirth: "1968-01-20", age: 56, gender: "Male", maritalStatus: "Married",
    nationalId: "33334444", phone: "0799999999", address: "Nakuru, Kenya",
    nextOfKin: "Ann Mbugua", nextOfKinPhone: "0710101010",
    bloodGroup: "A-", allergies: "Codeine", category: "Outpatient",
    clinicCategory: "Physiotherapy", assignedDoctor: "u9", assignedDoctorName: "Physio Alex Odhiambo", tokenNumber: "A003",
    visitDate: "2026-04-13", registeredAt: "2026-04-13T10:00:00", registeredBy: "Front Office Mary Atieno"
  },
];

// ============================================================
// TRIAGE RECORDS
// ============================================================
export const MOCK_TRIAGE: TriageRecord[] = [
  {
    id: "t1", patientId: "p1", patientName: "John Kamau", patientNumber: "OP-2026-0001",
    bloodPressure: "140/90", pulse: 88, temperature: 37.2, respiratoryRate: 18,
    oxygenSaturation: 98, weight: 78, height: 175, bmi: 25.5,
    chiefComplaint: "Headache and dizziness for 3 days",
    priority: "Urgent", status: "Seen",
    triageNurse: "Nurse Jane Wambui", assignedDoctor: "u3",
    visitDate: "2026-04-13T08:30:00", notes: "Patient reports persistent headache"
  },
  {
    id: "t2", patientId: "p2", patientName: "Faith Achieng", patientNumber: "OP-2026-0002",
    bloodPressure: "110/70", pulse: 72, temperature: 36.8, respiratoryRate: 16,
    oxygenSaturation: 99, weight: 60, height: 162, bmi: 22.9,
    chiefComplaint: "Right ankle pain after fall",
    priority: "Less Urgent", status: "In Progress",
    triageNurse: "Nurse Jane Wambui", assignedDoctor: "u10",
    visitDate: "2026-04-13T09:00:00", notes: "Patient twisted ankle"
  },
  {
    id: "t3", patientId: "p4", patientName: "Alice Njoroge", patientNumber: "EM-2026-0001",
    bloodPressure: "90/60", pulse: 120, temperature: 39.5, respiratoryRate: 28,
    oxygenSaturation: 92, weight: 42, height: 155, bmi: 17.5,
    chiefComplaint: "High fever, difficulty breathing",
    priority: "Immediate", status: "In Progress",
    triageNurse: "Nurse Jane Wambui", assignedDoctor: "u6",
    visitDate: "2026-04-13T07:35:00", notes: "Critical - needs immediate attention"
  },
];

// ============================================================
// CONSULTATIONS
// ============================================================
export const MOCK_CONSULTATIONS: Consultation[] = [
  {
    id: "c1", patientId: "p1", patientName: "John Kamau", patientNumber: "OP-2026-0001",
    doctorSpecialty: "General",
    triageId: "t1", doctorId: "u3", doctorName: "Dr. James Kariuki",
    consultationDate: "2026-04-13T10:00:00", status: "Completed",
    history: {
      presentingCondition: "Headache and dizziness for 3 days",
      historyOfPresentComplaint: "Patient presents with 3-day history of persistent headache and dizziness. No prior episodes. Headache is throbbing in nature, worse in the morning. Associated dizziness on standing.",
      previousMedicalHistory: "Hypertension diagnosed 2 years ago, not on medication. No diabetes. No previous surgeries.",
      drugHistory: "Occasional paracetamol for headaches. No regular medications.",
      allergyHistory: "Penicillin - rash",
      familyHistory: "Father died of stroke at 60. Mother has hypertension.",
      socialHistory: "Non-smoker. No alcohol. Works as accountant, sedentary lifestyle."
    },
    physicalExamination: "BP 140/90, HR 88, alert and oriented. No focal neurological deficits. Cardiovascular normal.",
    diagnoses: [
      { icdCode: "I10", description: "Essential (primary) hypertension", type: "Primary" },
      { icdCode: "R42", description: "Dizziness", type: "Secondary" }
    ],
    prescriptions: [
      { id: "rx1", drugName: "Amlodipine", dosage: "5mg", frequency: "Once daily", duration: "30 days", route: "Oral", quantity: 30, instructions: "Take in the morning" },
      { id: "rx2", drugName: "Aspirin", dosage: "100mg", frequency: "Once daily", duration: "30 days", route: "Oral", quantity: 30, instructions: "Take after meals" }
    ],
    labRequests: [
      { id: "lr1", testName: "Full Blood Count", testCode: "FBC", urgency: "Routine", specimen: "Venous blood" },
      { id: "lr2", testName: "Urea, Electrolytes & Creatinine", testCode: "UEC", urgency: "Routine", specimen: "Venous blood" }
    ],
    radiologyRequests: [],
    clinicalNotes: "Patient diagnosed with hypertension. Started on antihypertensive therapy. Follow up in 2 weeks.",
    followUpDate: "2026-04-27"
  },
  {
    id: "c2", patientId: "p2", patientName: "Faith Achieng", patientNumber: "OP-2026-0002",
    doctorSpecialty: "Ortho & Trauma",
    triageId: "t2", doctorId: "u10", doctorName: "Dr. Sam Ouma",
    consultationDate: "2026-04-13T11:00:00", status: "In Progress",
    history: {
      presentingCondition: "Right ankle pain and swelling after fall",
      historyOfPresentComplaint: "Patient fell from motorcycle yesterday and landed on right ankle. Immediate pain and swelling. Unable to bear weight initially but can walk with limp now.",
      previousMedicalHistory: "No previous injuries. No chronic illnesses.",
      drugHistory: "None",
      allergyHistory: "None known",
      familyHistory: "Mother has diabetes",
      socialHistory: "Student, non-smoker"
    },
    physicalExamination: "Right ankle swollen, tender over lateral malleolus. Neurovascular intact.",
    diagnoses: [],
    prescriptions: [],
    labRequests: [],
    radiologyRequests: [
      { id: "rr1", modality: "X-Ray", bodyPart: "Right Ankle", clinicalIndication: "Rule out fracture", urgency: "Urgent" }
    ],
    clinicalNotes: "X-ray to rule out fracture"
  },
];

// ============================================================
// PHARMACY ORDERS
// ============================================================
export const MOCK_PHARMACY_ORDERS: PharmacyOrder[] = [
  {
    id: "po1", consultationId: "c1", patientId: "p1",
    patientName: "John Kamau", patientNumber: "OP-2026-0001",
    doctorName: "Dr. James Kariuki",
    diagnoses: ["Essential (primary) hypertension", "Dizziness"],
    prescriptions: [
      { id: "rx1", drugName: "Amlodipine", dosage: "5mg", frequency: "Once daily", duration: "30 days", route: "Oral", quantity: 30 },
      { id: "rx2", drugName: "Aspirin", dosage: "100mg", frequency: "Once daily", duration: "30 days", route: "Oral", quantity: 30 }
    ],
    status: "Pending", createdAt: "2026-04-13T10:30:00"
  },
];

// ============================================================
// LAB ORDERS
// ============================================================
export const MOCK_LAB_ORDERS: LabOrder[] = [
  {
    id: "lo1", consultationId: "c1", patientId: "p1",
    patientName: "John Kamau", patientNumber: "OP-2026-0001",
    doctorName: "Dr. James Kariuki",
    tests: [
      { id: "lr1", testName: "Full Blood Count", testCode: "FBC", urgency: "Routine", specimen: "Venous blood" },
      { id: "lr2", testName: "Urea, Electrolytes & Creatinine", testCode: "UEC", urgency: "Routine", specimen: "Venous blood" }
    ],
    status: "Sample Collected",
    sampleCollectedBy: "Lab Tech Peter Otieno",
    sampleCollectedAt: "2026-04-13T11:00:00",
    createdAt: "2026-04-13T10:35:00"
  },
];

// ============================================================
// RADIOLOGY ORDERS
// ============================================================
export const MOCK_RADIOLOGY_ORDERS: RadiologyOrder[] = [
  {
    id: "ro1", consultationId: "c2", patientId: "p2",
    patientName: "Faith Achieng", patientNumber: "OP-2026-0002",
    doctorName: "Dr. Sam Ouma",
    modality: "X-Ray", bodyPart: "Right Ankle",
    clinicalIndication: "Rule out fracture",
    urgency: "Urgent", status: "Pending",
    createdAt: "2026-04-13T11:15:00"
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
    status: "In Stock", conditions: ["Hypertension", "Angina"], addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-01"
  },
  {
    id: "d2", code: "ASP-100", genericName: "Aspirin", brandName: "Disprin",
    category: "Analgesic", formulation: "Tablet", strength: "100mg",
    unitOfMeasure: "Tablet", manufacturer: "Bayer", supplier: "KEMSA",
    unitPrice: 5, currentStock: 80, reorderLevel: 100, maximumStock: 500,
    expiryDate: "2025-06-30", batchNumber: "B2024-002", storageLocation: "Shelf A2",
    status: "Low Stock", conditions: ["Pain", "Fever", "Antiplatelet"], addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-01"
  },
  {
    id: "d3", code: "AMX-500", genericName: "Amoxicillin", brandName: "Amoxil",
    category: "Antibiotic", formulation: "Capsule", strength: "500mg",
    unitOfMeasure: "Capsule", manufacturer: "GSK", supplier: "KEMSA",
    unitPrice: 20, currentStock: 300, reorderLevel: 50, maximumStock: 600,
    expiryDate: "2025-12-31", batchNumber: "B2024-003", storageLocation: "Shelf B1",
    status: "In Stock", conditions: ["Bacterial Infection"], addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-01"
  },
  {
    id: "d4", code: "MET-500", genericName: "Metformin", brandName: "Glucophage",
    category: "Antidiabetic", formulation: "Tablet", strength: "500mg",
    unitOfMeasure: "Tablet", manufacturer: "Merck", supplier: "KEMSA",
    unitPrice: 18, currentStock: 0, reorderLevel: 100, maximumStock: 800,
    expiryDate: "2026-03-31", batchNumber: "B2024-004", storageLocation: "Shelf B2",
    status: "Out of Stock", conditions: ["Diabetes"], addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-05"
  },
  {
    id: "d5", code: "PCM-500", genericName: "Paracetamol", brandName: "Panadol",
    category: "Analgesic", formulation: "Tablet", strength: "500mg",
    unitOfMeasure: "Tablet", manufacturer: "GlaxoSmithKline", supplier: "KEMSA",
    unitPrice: 3, currentStock: 1200, reorderLevel: 200, maximumStock: 2000,
    expiryDate: "2026-06-30", batchNumber: "B2024-005", storageLocation: "Shelf A3",
    status: "In Stock", conditions: ["Pain", "Fever"], addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-01"
  },
  {
    id: "d6", code: "ART-20", genericName: "Artemether/Lumefantrine", brandName: "Coartem",
    category: "Antiparasitic", formulation: "Tablet", strength: "20/120mg",
    unitOfMeasure: "Tablet", manufacturer: "Novartis", supplier: "KEMSA",
    unitPrice: 45, currentStock: 150, reorderLevel: 50, maximumStock: 400,
    expiryDate: "2025-09-30", batchNumber: "B2024-006", storageLocation: "Shelf C1",
    status: "In Stock", conditions: ["Malaria"], addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-01"
  },
  {
    id: "d7", code: "ORS-PKT", genericName: "Oral Rehydration Salts", brandName: "ORS",
    category: "Other", formulation: "Syrup", strength: "1 sachet",
    unitOfMeasure: "Sachet", manufacturer: "UNICEF", supplier: "KEMSA",
    unitPrice: 10, currentStock: 45, reorderLevel: 50, maximumStock: 300,
    expiryDate: "2026-01-31", batchNumber: "B2024-007", storageLocation: "Shelf D1",
    status: "Low Stock", conditions: ["Dehydration", "Diarrhea"], addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-08"
  },
  {
    id: "d8", code: "NIF-10", genericName: "Nifedipine", brandName: "Adalat",
    category: "Antihypertensive", formulation: "Tablet", strength: "10mg",
    unitOfMeasure: "Tablet", manufacturer: "Bayer", supplier: "KEMSA",
    unitPrice: 25, currentStock: 200, reorderLevel: 50, maximumStock: 500,
    expiryDate: "2025-10-31", batchNumber: "B2024-008", storageLocation: "Shelf A4",
    status: "In Stock", conditions: ["Hypertension"], addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-01"
  },
  {
    id: "d9", code: "IBU-400", genericName: "Ibuprofen", brandName: "Brufen",
    category: "Analgesic", formulation: "Tablet", strength: "400mg",
    unitOfMeasure: "Tablet", manufacturer: "Pfizer", supplier: "KEMSA",
    unitPrice: 8, currentStock: 450, reorderLevel: 100, maximumStock: 800,
    expiryDate: "2026-03-31", batchNumber: "B2024-009", storageLocation: "Shelf A5",
    status: "In Stock", conditions: ["Pain", "Inflammation"], addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-01"
  },
  {
    id: "d10", code: "RAN-150", genericName: "Ranitidine", brandName: "Zantac",
    category: "Other", formulation: "Tablet", strength: "150mg",
    unitOfMeasure: "Tablet", manufacturer: "GSK", supplier: "KEMSA",
    unitPrice: 12, currentStock: 280, reorderLevel: 50, maximumStock: 500,
    expiryDate: "2025-12-31", batchNumber: "B2024-010", storageLocation: "Shelf C2",
    status: "In Stock", conditions: ["Acid Reflux", "Ulcer"], addedBy: "Pharmacist Grace Mwangi", updatedAt: "2024-04-01"
  },
];

// ============================================================
// INSURANCE PROVIDERS
// ============================================================
export const MOCK_INSURANCE_PROVIDERS: InsuranceProvider[] = [
  { id: "ins1", name: "NHIF", code: "NHIF", contact: "020-2722222", coverage: 80 },
  { id: "ins2", name: "AAR", code: "AAR", contact: "0700-222-222", coverage: 85 },
  { id: "ins3", name: "Jubilee", code: "JUB", contact: "0709-222-000", coverage: 90 },
  { id: "ins4", name: "Britam", code: "BRI", contact: "0711-444-444", coverage: 75 },
  { id: "ins5", name: "Old Mutual", code: "OM", contact: "0722-333-333", coverage: 80 },
  { id: "ins6", name: "Sanlam", code: "SAN", contact: "0700-555-555", coverage: 70 },
  { id: "ins7", name: "APA", code: "APA", contact: "0733-666-666", coverage: 85 },
  { id: "ins8", name: "Direct Bill", code: "CASH", contact: "N/A", coverage: 0 },
];

// ============================================================
// INVOICES
// ============================================================
export const MOCK_INVOICES: Invoice[] = [
  {
    id: "inv1", invoiceNumber: "INV-2026-0001",
    patientId: "p1", patientName: "John Kamau", patientNumber: "OP-2026-0001",
    consultationId: "c1",
    items: [
      { id: "i1", serviceCode: "CON", description: "Consultation", quantity: 1, unitPrice: 500, total: 500 },
      { id: "i2", serviceCode: "FBC", description: "Full Blood Count", quantity: 1, unitPrice: 300, total: 300 },
      { id: "i3", serviceCode: "UEC", description: "UEC", quantity: 1, unitPrice: 400, total: 400 },
      { id: "i4", serviceCode: "MED", description: "Prescription - Amlodipine", quantity: 1, unitPrice: 450, total: 450 },
    ],
    subtotal: 1650, discount: 0, tax: 0, total: 1650,
    insuranceProvider: "NHIF", insuranceClaim: 1320, patientPay: 330,
    status: "Insurance", createdBy: "Claims Officer Peter Ndegwa", createdAt: "2026-04-13T12:00:00"
  },
];

// ============================================================
// NUTRITION ITEMS
// ============================================================
export const MOCK_NUTRITION: NutritionItem[] = [
  { id: "n1", name: "High Protein Supplement", category: "Supplement", unit: "Sachet", stock: 50, minStock: 20 },
  { id: "n2", name: "ORS Packets", category: "Electrolyte", unit: "Packet", stock: 100, minStock: 30 },
  { id: "n3", name: "Nutritional Bearing", category: "Formula", unit: "Tin", stock: 25, minStock: 10 },
  { id: "n4", name: "Glucose Powder", category: "Carbohydrate", unit: "Kg", stock: 15, minStock: 5 },
];

// ============================================================
// NUTRITION PLANS
// ============================================================
export const MOCK_NUTRITION_PLANS: NutritionPlan[] = [
  {
    id: "np1", patientId: "p3", patientName: "Samuel Mutua",
    dietType: "Diabetic", calories: 1800, proteins: 80, carbs: 200, fats: 60,
    meals: "3 main meals + 2 snacks", restrictions: "Low sugar, low fat",
    createdBy: "Nutritionist Grace Juma", createdAt: "2026-04-12T15:00:00"
  },
];

// ============================================================
// STORE ITEMS
// ============================================================
export const MOCK_STORE_ITEMS: StoreItem[] = [
  { id: "s1", code: "GLOV-BOX", name: "Gloves (Box)", category: "Consumables", unit: "Box", currentStock: 45, minStock: 20, maxStock: 100, unitPrice: 450, status: "In Stock" },
  { id: "s2", code: "SYR-5ML", name: "Syringe 5ml", category: "Consumables", unit: "Piece", currentStock: 200, minStock: 50, maxStock: 500, unitPrice: 15, status: "In Stock" },
  { id: "s3", code: "CATH-UR", name: "Urinary Catheter", category: "Medical", unit: "Piece", currentStock: 30, minStock: 10, maxStock: 50, unitPrice: 280, status: "In Stock" },
  { id: "s4", code: "BAND-LG", name: "Bandage Large", category: "Dressings", unit: "Roll", currentStock: 60, minStock: 20, maxStock: 120, unitPrice: 85, status: "In Stock" },
  { id: "s5", code: "COT-WOOL", name: "Cotton Wool", category: "Dressings", unit: "Kg", currentStock: 8, minStock: 5, maxStock: 20, unitPrice: 350, status: "Low Stock" },
  { id: "s6", code: "SAFIX", name: "Savlon", category: "Antiseptic", unit: "Bottle", currentStock: 25, minStock: 10, maxStock: 50, unitPrice: 180, status: "In Stock" },
];

// ============================================================
// REQUISITIONS
// ============================================================
export const MOCK_REQUISITIONS: Requisition[] = [
  {
    id: "req1", requisitionNumber: "REQ-2026-0001", type: "Drug",
    department: "Pharmacy", requestedBy: "Pharmacist Grace Mwangi",
    requestedAt: "2026-04-10T09:00:00", status: "Approved",
    items: [
      { id: "ri1", drugId: "d2", itemName: "Aspirin 100mg", itemCode: "ASP-100", requestedQuantity: 500, approvedQuantity: 500, unitOfMeasure: "Tablet", reason: "Low stock" },
      { id: "ri2", drugId: "d4", itemName: "Metformin 500mg", itemCode: "MET-500", requestedQuantity: 400, approvedQuantity: 400, unitOfMeasure: "Tablet", reason: "Stock out" },
    ],
    approvedBy: "Admin User", approvedAt: "2026-04-11T10:00:00",
    notes: "Urgent - stock out situation"
  },
  {
    id: "req2", requisitionNumber: "REQ-2026-0002", type: "Drug",
    department: "Pharmacy", requestedBy: "Pharmacist Grace Mwangi",
    requestedAt: "2026-04-13T08:00:00", status: "Submitted",
    items: [
      { id: "ri3", drugId: "d7", itemName: "ORS Sachets", itemCode: "ORS-PKT", requestedQuantity: 200, unitOfMeasure: "Sachet", reason: "Running low" },
    ],
    notes: "Routine monthly requisition"
  },
  {
    id: "req3", requisitionNumber: "REQ-2026-0003", type: "Supplies",
    department: "Laboratory", requestedBy: "Lab Tech Peter Otieno",
    requestedAt: "2026-04-12T11:00:00", status: "Draft",
    items: [
      { id: "ri4", itemName: "Gloves (Box)", requestedQuantity: 10, unitOfMeasure: "Box", reason: "Monthly supply" },
      { id: "ri5", itemName: "Specimen Tubes", requestedQuantity: 100, unitOfMeasure: "Pack", reason: "Running low" },
    ],
    notes: "Lab supplies monthly requisition"
  },
];

// ============================================================
// SYSTEM SETTINGS
// ============================================================
export const MOCK_SYSTEM_SETTINGS: SystemSettings = {
  hospitalName: "Level 5 Referral Hospital",
  address: "P.O. Box 12345, Nairobi, Kenya",
  phone: "020-2222222",
  email: "info@hmis.go.ke",
  insuranceProviders: MOCK_INSURANCE_PROVIDERS,
  enabledModules: [
    "front_office", "triage", "doctor", "nurse", "pharmacy", 
    "lab", "radiology", "xray", "claims", "nutrition", 
    "store", "procurement", "admin"
  ],
  maintenanceMode: false
};

// ============================================================
// ICD-10 DIAGNOSES (Sample - fetched from internet in production)
// ============================================================
export const ICD_DIAGNOSES = [
  { code: "A09", description: "Other gastroenteritis and colitis" },
  { code: "B54", description: "Unspecified malaria" },
  { code: "E11.9", description: "Type 2 diabetes mellitus without complications" },
  { code: "I10", description: "Essential (primary) hypertension" },
  { code: "I21.9", description: "Acute myocardial infarction, unspecified" },
  { code: "J18.9", description: "Pneumonia, unspecified organism" },
  { code: "J44.9", description: "Chronic obstructive pulmonary disease, unspecified" },
  { code: "K35.9", description: "Acute appendicitis, unspecified" },
  { code: "K80.0", description: "Calculus of gallbladder with acute cholecystitis" },
  { code: "L30.9", description: "Dermatitis, unspecified" },
  { code: "M54.5", description: "Low back pain" },
  { code: "N39.0", description: "Urinary tract infection, site not specified" },
  { code: "O80", description: "Encounter for full-term uncomplicated delivery" },
  { code: "R10.9", description: "Unspecified abdominal pain" },
  { code: "R42", description: "Dizziness and giddiness" },
  { code: "R50.9", description: "Fever, unspecified" },
  { code: "R51", description: "Headache" },
  { code: "R52", description: "Pain, unspecified" },
  { code: "S06.5", description: "Traumatic cerebral edema" },
  { code: "S82.0", description: "Fracture of patella" },
  { code: "T14.1", description: "Open wound of unspecified body region" },
  { code: "Z00.0", description: "General adult medical examination" },
];