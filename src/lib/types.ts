// ============================================================
// HMIS - Health Management Information System Types
// ============================================================

export type UserRole = 
  | "admin" 
  | "triage" 
  | "doctor" 
  | "pharmacist" 
  | "lab_technician"
  | "nurse"
  | "nurse_assistant"
  | "physiotherapist"
  | "ortho_trauma"
  | "occ_therapist"
  | "nutritionist"
  | "radiology"
  | "xray"
  | "front_office"
  | "claims"
  | "procurement"
  | "store";

export type UserRoleLabel = {
  id: UserRole;
  label: string;
  color: string;
};

export const USER_ROLES: UserRoleLabel[] = [
  { id: "admin", label: "Administrator", color: "#7c3aed" },
  { id: "doctor", label: "Doctor", color: "#0f766e" },
  { id: "nurse", label: "Nurse", color: "#0891b2" },
  { id: "nurse_assistant", label: "Nurse Assistant", color: "#06b6d4" },
  { id: "physiotherapist", label: "Physiotherapist", color: "#f59e0b" },
  { id: "ortho_trauma", label: "Ortho & Trauma", color: "#dc2626" },
  { id: "occ_therapist", label: "Occupational Therapist", color: "#d97706" },
  { id: "nutritionist", label: "Nutritionist", color: "#65a30d" },
  { id: "pharmacist", label: "Pharmacist", color: "#2563eb" },
  { id: "lab_technician", label: "Lab Technician", color: "#9333ea" },
  { id: "radiology", label: "Radiology", color: "#0891b2" },
  { id: "xray", label: "X-Ray Technician", color: "#0284c7" },
  { id: "triage", label: "Triage", color: "#e11d48" },
  { id: "front_office", label: "Front Office", color: "#4f46e5" },
  { id: "claims", label: "Claims Department", color: "#7c3aed" },
  { id: "procurement", label: "Procurement Officer", color: "#ca8a04" },
  { id: "store", label: "Store Keeper", color: "#854d0e" },
];

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  phone: string;
  department: string;
  specialty?: string;
  isActive: boolean;
  createdAt: string;
}

// ============================================================
// PATIENT
// ============================================================
export type Gender = "Male" | "Female" | "Other";
export type MaritalStatus = "Single" | "Married" | "Divorced" | "Widowed";
export type PatientCategory = "Outpatient" | "Inpatient" | "Emergency";
export type ClinicCategory = "General" | "Ortho & Trauma" | "Physiotherapy" | "Occupational Therapy" | "Nutrition" | "Dental" | "Cardiology" | "Pediatrics" | "Gynecology";

export interface Patient {
  id: string;
  patientNumber: string;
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
  clinicCategory?: ClinicCategory;
  insuranceProvider?: string;
  insuranceNumber?: string;
  assignedDoctor?: string;
  assignedDoctorName?: string;
  tokenNumber?: string;
  visitDate?: string;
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
  bloodPressure: string;
  pulse: number;
  temperature: number;
  respiratoryRate: number;
  oxygenSaturation: number;
  weight: number;
  height: number;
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
export type DoctorSpecialty = "General" | "Ortho & Trauma" | "Physiotherapy" | "Occupational Therapy" | "Nutrition";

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
  route: string;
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

export interface RadiologyRequest {
  id: string;
  modality: "X-Ray" | "CT" | "MRI" | "Ultrasound";
  bodyPart: string;
  clinicalIndication: string;
  urgency: "Routine" | "Urgent" | "STAT";
  notes?: string;
}

export interface PatientHistory {
  presentingCondition: string;
  historyOfPresentComplaint: string;
  previousMedicalHistory: string;
  drugHistory: string;
  allergyHistory: string;
  familyHistory: string;
  socialHistory: string;
}

export interface Consultation {
  id: string;
  patientId: string;
  patientName: string;
  patientNumber: string;
  doctorSpecialty: DoctorSpecialty;
  triageId?: string;
  doctorId: string;
  doctorName: string;
  consultationDate: string;
  status: ConsultationStatus;
  history: PatientHistory;
  physicalExamination: string;
  diagnoses: Diagnosis[];
  prescriptions: Prescription[];
  labRequests: LabRequest[];
  radiologyRequests: RadiologyRequest[];
  referral?: string;
  followUpDate?: string;
  clinicalNotes: string;
  // Legacy fields for backward compatibility
  chiefComplaint?: string;
  historyOfPresentIllness?: string;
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
  diagnoses: string[];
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
  criticalAlert?: boolean;
  sharedToDoctor?: boolean;
  sharedAt?: string;
  createdAt: string;
}

// ============================================================
// RADIOLOGY
// ============================================================
export type RadiologyStatus = "Pending" | "Scheduled" | "In Progress" | "Completed" | "Cancelled";
export type RadiologyModality = "X-Ray" | "CT" | "MRI" | "Ultrasound" | "Mammography";

export interface RadiologyOrder {
  id: string;
  consultationId: string;
  patientId: string;
  patientName: string;
  patientNumber: string;
  doctorName: string;
  modality: RadiologyModality;
  bodyPart: string;
  clinicalIndication: string;
  urgency: "Routine" | "Urgent" | "STAT";
  status: RadiologyStatus;
  scheduledAt?: string;
  performedBy?: string;
  performedAt?: string;
  findings?: string;
  impressions?: string;
  sharedToDoctor?: boolean;
  sharedAt?: string;
  createdAt: string;
}

// ============================================================
// X-RAY
// ============================================================
export type XRayStatus = "Pending" | "Taken" | "Developed" | "Completed";

export interface XRayOrder {
  id: string;
  patientId: string;
  patientName: string;
  bodyPart: string;
  views: string;
  status: XRayStatus;
  takenBy?: string;
  createdAt: string;
}

// ============================================================
// NUTRITION
// ============================================================
export interface NutritionItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  stock: number;
  minStock: number;
}

export interface NutritionPlan {
  id: string;
  patientId: string;
  patientName: string;
  dietType: string;
  calories: number;
  proteins: number;
  carbs: number;
  fats: number;
  meals: string;
  restrictions: string;
  createdBy: string;
  createdAt: string;
}

// ============================================================
// CLAIMS / BILLING
// ============================================================
export type InvoiceStatus = "Draft" | "Pending" | "Paid" | "Partial" | "Insurance" | "Cancelled";
export type PaymentMethod = "Cash" | "Insurance" | "M-Pesa" | "Bank" | "Credit";

export interface InsuranceProvider {
  id: string;
  name: string;
  code: string;
  contact: string;
  coverage: number;
}

export interface InvoiceItem {
  id: string;
  serviceCode: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  patientId: string;
  patientName: string;
  patientNumber: string;
  consultationId?: string;
  items: InvoiceItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  insuranceProvider?: string;
  insuranceClaim?: number;
  patientPay: number;
  status: InvoiceStatus;
  paymentMethod?: PaymentMethod;
  paidAmount?: number;
  createdBy: string;
  createdAt: string;
}

// ============================================================
// STORE / INVENTORY
// ============================================================
export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock" | "Expired";

export interface StoreItem {
  id: string;
  code: string;
  name: string;
  category: string;
  unit: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unitPrice: number;
  expiryDate?: string;
  status: StockStatus;
  supplier?: string;
  lastReceived?: string;
}

// ============================================================
// DRUGS / INVENTORY
// ============================================================
export type DrugCategory = "Antibiotic" | "Analgesic" | "Antihypertensive" | "Antidiabetic" | "Antifungal" | "Antiparasitic" | "Antiretroviral" | "Vaccine" | "IV Fluid" | "Surgical" | "Other";
export type DrugFormulation = "Tablet" | "Capsule" | "Syrup" | "Injection" | "Cream" | "Ointment" | "Drops" | "Inhaler" | "Suppository" | "Patch";

export interface Drug {
  id: string;
  code: string;
  genericName: string;
  brandName?: string;
  category: DrugCategory;
  formulation: DrugFormulation;
  strength: string;
  unitOfMeasure: string;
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
  conditions?: string[];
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
  pendingRadiology: number;
  pendingPharmacy: number;
  totalDrugs: number;
  lowStockDrugs: number;
  pendingRequisitions: number;
  totalUsers: number;
}

// ============================================================
// SYSTEM SETTINGS
// ============================================================
export interface SystemSettings {
  hospitalName: string;
  hospitalLogo?: string;
  address: string;
  phone: string;
  email: string;
  insuranceProviders: InsuranceProvider[];
  enabledModules: string[];
  maintenanceMode: boolean;
}