# Active Context: HMIS - Health Management Information System

## Current State

**Project Status**: ✅ Full HMIS System Built & Production Build Passing

A complete Health Management Information System (HMIS) built on Next.js 16 with TypeScript, Tailwind CSS 4, and lucide-react icons. All modules are functional with in-memory state management.

## Recently Completed

- [x] Base Next.js 16 setup with App Router, TypeScript, Tailwind CSS 4
- [x] HMIS Types & interfaces (`src/lib/types.ts`) - Patient, Triage, Consultation, Pharmacy, Lab, Drug, Requisition
- [x] Mock data store (`src/lib/store.ts`) - Seeded data for all modules
- [x] Shared components: `Sidebar`, `DashboardLayout`, `Modal`, `StatusBadge`, `StatCard`
- [x] Login/Landing page (`/`) - Role-based quick access, demo accounts
- [x] Admin Dashboard (`/admin`) - Stats, department status, drug alerts, activity log
- [x] User Management (`/admin/users`) - CRUD for staff accounts
- [x] Triage Module (`/triage`) - Patient registration, vitals, priority queue (Immediate/Urgent/Less Urgent/Non-Urgent)
- [x] Doctor Console (`/doctor`) - Consultations, ICD diagnoses, prescriptions, lab requests
- [x] Pharmacy (`/pharmacy`) - Prescription dispensing, stock alerts
- [x] Laboratory (`/lab`) - Lab orders, sample collection, result entry with reference ranges
- [x] Drug Management (`/drugs`) - Drug formulary, stock management, add/edit/stock update
- [x] Requisitions (`/requisitions`) - Full workflow: Draft → Submitted → Approved → Issued → Received
- [x] TypeScript typecheck: PASS
- [x] ESLint lint: PASS
- [x] Next.js production build: PASS (all 10 routes prerendered)

## Architecture

```
src/
├── app/
│   ├── page.tsx              # Login page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   ├── admin/
│   │   ├── page.tsx          # Admin dashboard
│   │   └── users/page.tsx    # User management
│   ├── triage/page.tsx       # Triage module
│   ├── doctor/page.tsx       # Doctor consultation
│   ├── pharmacy/page.tsx     # Pharmacy dispensing
│   ├── lab/page.tsx          # Laboratory
│   ├── drugs/page.tsx        # Drug inventory
│   └── requisitions/page.tsx # Requisitions
├── components/
│   ├── Sidebar.tsx
│   ├── DashboardLayout.tsx
│   ├── Modal.tsx
│   ├── StatusBadge.tsx
│   └── StatCard.tsx
└── lib/
    ├── types.ts              # All TypeScript interfaces
    └── store.ts              # Mock data (in-memory)
```

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Icons**: lucide-react 1.8
- **State**: React useState (client-side in-memory)
- **Auth**: Demo role-based login (no backend)

## Demo Accounts (password: hmis2024)

| Role | Email |
|------|-------|
| admin | admin@hmis.go.ke |
| triage | triage@hmis.go.ke |
| doctor | doctor@hmis.go.ke |
| pharmacist | pharmacy@hmis.go.ke |
| lab_technician | lab@hmis.go.ke |

## HMIS Modules Implemented

1. **Triage**: Patient registration (demographics, insurance, blood group, allergies), vitals (BP, pulse, temp, SpO2, weight, height, BMI), 4-level priority classification (Immediate/Urgent/Less Urgent/Non-Urgent), queue management
2. **Doctor**: Consultation form, HPI, physical exam, ICD-10 diagnoses, drug prescriptions, lab investigation requests, referrals, follow-up dates
3. **Pharmacy**: Prescription queue, dispensing workflow, drug availability check, stock alerts
4. **Laboratory**: Test request tracking, sample collection, processing, result entry with reference ranges and flags
5. **Drugs**: Drug formulary, category/formulation/strength tracking, stock management, expiry tracking, reorder levels
6. **Requisitions**: Full approval workflow, department-based requisitions, item quantity management

## Session History

| Date | Changes |
|------|---------|
| 2026-04-13 | Full HMIS system built from scratch - all 7 modules implemented |
