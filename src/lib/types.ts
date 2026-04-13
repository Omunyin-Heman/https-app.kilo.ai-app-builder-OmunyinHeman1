// ============================================================
// HMIS - Health Management Information System Types
// ============================================================

export type UserRole = "admin" | "triage" | "doctor" | "pharmacist" | "lab_technician";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  phone: string;
  department: string;
  isActive: boolean;
  createdAt: string;
}

// ============================================================
// PATIENT
// ============================================================
export type Gender = "Male" | "Female" | "Other";
export type MaritalStatus = "Single" | "Married" | "Divorced" | "Widowed";
export type PatientCategory = "Outpatient" | "Inpatient" | "Emergency";

export interface Patient {
  id: string;
  patientNumber: string; // e.g., OP-2024-0001
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  age: number;
  gender: Gender;
  maritalStatus: MaritalStatus;
  nationalId: string;
  phone: string;
  email?: string;
  address: string;
  nextOfKin: string;
  nextOfKinPhone: string;
  bloodGroup?: string;
  allergies?: string;
  category: PatientCategory;
  insuranceProvider?: string;
  insuranceNumber?: string;
  registeredAt: string;
  registeredBy: string;
}

// ============================================================
// TRIAGE
// ============================================================
export type TriagePriority = "Immediate" | "Urgent" | "Less Urgent" | "Non-Urgent";
export type TriageStatus = "Waiting" | "In Progress" | "Seen" | "Transferred";

export interface TriageRecord {
  id: string;
  patientId: string;
  patientName: string;
  patientNumber: string;
  bloodPressure: string; // e.g., "120/80"
  pulse: number;
  temperature: number; // Celsius
  respiratoryRate: number;
  oxygenSaturation: number; // %
  weight: number; // kg
  height: number; // cm
  bmi?: number;
  chiefComplaint: string;
  priority: TriagePriority;
  status: TriageStatus;
  triageNurse: string;
  assignedDoctor?: string;
  visitDate: string;
  notes?: string;
}

// ============================================================
// CONSULTATION / DOCTOR
// ============================================================
export type ConsultationStatus = "Pending" | "In Progress" | "Completed" | "Referred";

export interface Diagnosis {
  icdCode: string;
  description: string;
  type: "Primary" | "Secondary" | "Complication";
}

export interface Prescription {
  id: string;
  drugName: string;
  drugCode?: string;
  dosage: string;
  frequency: string;
  duration: string;
  route: string; // Oral, IV, IM, etc.
  quantity: number;
  instructions?: string;
}

export interface LabRequest {
  id: string;
  testName: string;
  testCode: string;
  urgency: "Routine" | "Urgent" | "STAT";
  specimen: string;
  notes?: string;
}

export interface Consultation {
  id: string;
  patientId: string;
  patientName: string;
  patientNumber: string;
  triageId?: string;
  doctorId: string;
  doctorName: string;
  consultationDate: string;
  status: ConsultationStatus;
  chiefComplaint: string;
  historyOfPresentIllness: string;
  physicalExamination: string;
  diagnoses: Diagnosis[];
  prescriptions: Prescription[];
  labRequests: LabRequest[];
  referral?: string;
  followUpDate?: string;
  clinicalNotes: string;
}

// ============================================================
// PHARMACY
// ============================================================
export type PrescriptionStatus = "Pending" | "Dispensed" | "Partial" | "On Hold" | "Cancelled";

export interface PharmacyOrder {
  id: string;
  consultationId: string;
  patientId: string;
  patientName: string;
  patientNumber: string;
  doctorName: string;
  prescriptions: Prescription[];
  status: PrescriptionStatus;
  dispensedBy?: string;
  dispensedAt?: string;
  notes?: string;
  createdAt: string;
}

// ============================================================
// LABORATORY
// ============================================================
export type LabTestStatus = "Pending" | "Sample Collected" | "Processing" | "Completed" | "Rejected";

export interface LabTestResult {
  parameter: string;
  value: string;
  unit: string;
  referenceRange: string;
  flag?: "Normal" | "High" | "Low" | "Critical";
}

export interface LabOrder {
  id: string;
  consultationId: string;
  patientId: string;
  patientName: string;
  patientNumber: string;
  doctorName: string;
  tests: LabRequest[];
  status: LabTestStatus;
  sampleCollectedBy?: string;
  sampleCollectedAt?: string;
  processedBy?: string;
  processedAt?: string;
  results?: LabTestResult[];
  remarks?: string;
  createdAt: string;
}

// ============================================================
// DRUGS / INVENTORY
// ============================================================
export type DrugCategory = "Antibiotic" | "Analgesic" | "Antihypertensive" | "Antidiabetic" | "Antifungal" | "Antiparasitic" | "Antiretroviral" | "Vaccine" | "IV Fluid" | "Surgical" | "Other";
export type DrugFormulation = "Tablet" | "Capsule" | "Syrup" | "Injection" | "Cream" | "Ointment" | "Drops" | "Inhaler" | "Suppository" | "Patch";
export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock" | "Expired";

export interface Drug {
  id: string;
  code: string;
  genericName: string;
  brandName?: string;
  category: DrugCategory;
  formulation: DrugFormulation;
  strength: string; // e.g., "500mg"
  unitOfMeasure: string; // e.g., "Tablet", "ml"
  manufacturer?: string;
  supplier?: string;
  unitPrice: number;
  currentStock: number;
  reorderLevel: number;
  maximumStock: number;
  expiryDate: string;
  batchNumber: string;
  storageLocation: string;
  status: StockStatus;
  addedBy: string;
  updatedAt: string;
}

// ============================================================
// REQUISITIONS
// ============================================================
export type RequisitionStatus = "Draft" | "Submitted" | "Approved" | "Rejected" | "Issued" | "Received";
export type RequisitionType = "Drug" | "Supplies" | "Equipment";

export interface RequisitionItem {
  id: string;
  drugId?: string;
  itemName: string;
  itemCode?: string;
  requestedQuantity: number;
  approvedQuantity?: number;
  issuedQuantity?: number;
  unitOfMeasure: string;
  reason?: string;
}

export interface Requisition {
  id: string;
  requisitionNumber: string;
  type: RequisitionType;
  department: string;
  requestedBy: string;
  requestedAt: string;
  status: RequisitionStatus;
  items: RequisitionItem[];
  notes?: string;
  approvedBy?: string;
  approvedAt?: string;
  rejectionReason?: string;
  issuedBy?: string;
  issuedAt?: string;
}

// ============================================================
// DASHBOARD STATS
// ============================================================
export interface DashboardStats {
  totalPatients: number;
  todayPatients: number;
  pendingTriage: number;
  pendingConsultations: number;
  pendingLab: number;
  pendingPharmacy: number;
  totalDrugs: number;
  lowStockDrugs: number;
  pendingRequisitions: number;
  totalUsers: number;
}
