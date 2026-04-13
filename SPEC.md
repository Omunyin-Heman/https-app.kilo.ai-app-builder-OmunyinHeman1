# HMIS - Health Management Information System Specification

## Level 5 Hospital Comprehensive HMIS

### Project Overview

**Project Name**: HMIS - Level 5 Hospital Management Information System
**Type**: Web-based Healthcare ERP
**Core Functionality**: Complete hospital automation with multi-department workflow, billing, Claims, and centralized administration
**Target Users**: All hospital staff across 16+ departments

---

## User Roles

| Role ID | Role Name | Permissions |
|---------|----------|-------------|
| admin | System Administrator | Full backend control, user management, settings |
| doctor | Doctor/Physician | Patient consultations, prescriptions, lab requests, diagnoses |
| nurse | Nurse | Patient care, vitals, nursing notes |
| nurse_assistant | Nurse Assistant | Support tasks, patient assistance |
| physiotherapist | Physiotherapist | physiotherapy sessions, rehabilitation |
| ortho_trauma | Ortho & Trauma | Orthopedic consultations, trauma management |
| occ_therapist | Occupational Therapist | Occupational therapy sessions |
| nutritionist | Nutritionist | Nutrition assessments, diet plans |
| pharmacist | Pharmacist | Dispensing, pharmacy management |
| lab_technician | Lab Technician | Lab tests, sample processing, results |
| radiology | Radiology Technician | Imaging, X-ray, MRI, CT |
| xray | X-Ray Technician | X-ray procedures |
| triage | Triage Nurse | Patient triage, vitals, priority |
| front_office | Front Office | Patient registration, doctor assignment |
| claims | Claims Department | Insurance billing, Claims processing |
| procurement | Procurement Officer | Requisitions, purchasing |
| store | Store Keeper | Inventory management |

---

## Page Structure

### 1. Login Page (`/`)
- Role-based login
- Quick access cards for each department
- Password: hmis2024

### 2. Admin Dashboard (`/admin`)
- Overall hospital stats
- Drug alerts (low stock, expired)
- Activity log
- Department status overview

### 3. Backend Control Panel (`/admin/backend`)
- System settings
- Database management
- Security settings
- Audit logs
- Module enable/disable

### 4. Front Office (`/front-office`)
- Patient registration
- Patient search
- Doctor assignment to patients
- Clinic category selection
- Queue management
- Patient token generation

### 5. Triage (`/triage`)
- Patient vitals capture
- Priority classification (Immediate/Urgent/Less Urgent/Non-Urgent)
- Queue management
- Patient transfer to doctor

### 6. Doctor Console (`/doctor`)
- Patient list (assigned from front office)
- Full consultation form:
  - Presenting condition
  - History of presenting complaint
  - Previous medical history
  - Allergies
  - Current medications
- Specialist departments:
  - General
  - Ortho & Trauma
  - Physiotherapy
  - Occupational Therapy
  - Nutrition
- ICD diagnosis selection (fetched from internet)
- Drug prescriptions
- Lab requests
- Radiology requests
- Referrals

### 7. Laboratory (`/lab`)
- Lab request dashboard
- Sample collection
- Result entry
- Share results to doctors
- Result alarms/notifications

### 8. Radiology (`/radiology`)
- Radiology requests
- X-ray, CT, MRI categories
- Imaging scheduling
- Result sharing

### 9. X-Ray (`/xray`)
- X-ray requests
- X-ray procedures
- Film processing

### 10. Pharmacy (`/pharmacy`)
- Prescription queue
- Drug dispensing
- Drug search by condition
- Stock management

### 11. Claims/Billing (`/claims`)
- Patient billing
- Insurance providers
- Invoice generation
- Claims submission
- Invoice print/view

### 12. Nutrition Store (`/nutrition`)
- Nutrition inventory
- Diet supplements
- Feeding plans

### 13. Store/Inventory (`/store`)
- General inventory
- Consumables
- Procurement requests

### 14. Requisitions (`/requisitions`)
- Department requisitions
- Approval workflow

### 15. Drug Management (`/drugs`)
- Drug formulary
- Stock management

---

## Core Features

### 1. Patient Management
- Registration with demographics
- Insurance details (multiple providers)
- Medical history
- allergies tracking

### 2. Front Office Flow
- Patient arrival
- Category selection (OPD/IPD/Emergency)
- Clinic/specialty selection
- Doctor assignment
- Token generation
- Queue display

### 3. Doctor Consultation
- Full Hx template:
  - Presenting condition
  - History of presenting complaint (HOPC)
  - Previous medical history (PMH)
  - Drug history
  - Allergy history
  - Family history
  - Social history
- Specialty-based templates:
  - General Medicine
  - Ortho & Trauma
  - Physiotherapy
  - Occupational Therapy
  - Nutrition
- Diagnosis: Fetch ICD-10 from internet API
- Prescriptions: Full drug database
- Lab requests
- Radiology requests

### 4. Laboratory
- Doctor sends lab request
- Lab dashboard shows pending requests
- Sample collection workflow
- Result entry with reference ranges
- Share results to doctor
- Alarm for critical results

### 5. Radiology
- Doctor requests imaging
- Radiology categorizes (X-ray, CT, MRI, Ultrasound)
- X-ray department processes
- Results shared to doctor

### 6. Pharmacy
- Doctor prescribes
- Pharmacy receives request
- Drug search by condition/diagnosis
- Dispensing workflow
- Stock deduction

### 7. Claims/Billing
- Insurance providers (multiple)
- Service coding
- Invoice generation
- Claims submission
- Print invoice
- Payment tracking

### 8. Admin Backend
- User management (CRUD)
- Role management
- System settings
- Reports
- Audit logs

---

## Data Models

### Patient
- ID, Patient Number (e.g., OP-2026-0001)
- Name, DOB, Age, Gender
- Contact details
- Insurance provider & number
- Blood group, Allergies
- Registration date

### Consultation
- All history fields (presenting condition, HOPC, PMH, etc.)
- Diagnoses (ICD codes)
- Prescriptions
- Lab requests
- Radiology requests

### Lab Order
- Patient info
- Doctor request
- Test details
- Status tracking
- Results with reference ranges

### Radiology Order
- Patient info
- Modality (X-ray, CT, MRI)
- Body part
- Findings
- Images

### Invoice
- Patient info
- Services rendered
- Insurance claim
- Totals
- Payment status

---

## UI/UX Specification

### Color Palette
- Primary: `#0f766e` (Teal-700)
- Secondary: `#134e4a` (Teal-900)
- Accent: `#14b8a6` (Teal-500)
- Background: `#f0fdfa` (Teal-50)
- Surface: `#ffffff`
- Text: `#1e293b` (Slate-800)
- Success: `#22c55e`
- Warning: `#f59e0b`
- Error: `#ef4444`
- Info: `#3b82f6`

### Layout
- Sidebar navigation (collapsible)
- Top header with user info
- Main content area with cards
- Status badges for all statuses

### Components
- Data tables with sorting
- Forms with validation
- Modal dialogs
- Status badges
- Alert boxes
- Print-friendly invoices

---

## Acceptance Criteria

1. ✅ All 16+ user roles functional
2. ✅ Front office can assign patients to doctors
3. ✅ Doctor can write full patient Hx (presenting condition, HOPC, PMH)
4. ✅ Lab results can be shared to doctors
5. ✅ Result alarms for critical values
6. ✅ Pharmacy can fetch drugs by condition
7. ✅ ICD diagnosis fetched from internet
8. ✅ Billing with multiple insurance providers
9. ✅ Invoice view and print
10. ✅ Backend control panel for admin
11. ✅ Radiology and X-ray departments
12. ✅ Nutrition store module
13. ✅ Store/inventory module
14. ✅ All modules passing typecheck
15. ✅ Production build passing