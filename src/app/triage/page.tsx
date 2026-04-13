"use client";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import StatusBadge from "@/components/StatusBadge";
import Modal from "@/components/Modal";
import { MOCK_TRIAGE, MOCK_PATIENTS } from "@/lib/store";
import { Patient, TriageRecord, TriagePriority } from "@/lib/types";
import {
  Plus, Activity, Thermometer, Heart, Wind,
  AlertCircle, Eye, ClipboardList, UserPlus, Search
} from "lucide-react";

const PRIORITY_ORDER: Record<TriagePriority, number> = {
  Immediate: 0, Urgent: 1, "Less Urgent": 2, "Non-Urgent": 3
};

export default function TriagePage() {
  const [triageRecords, setTriageRecords] = useState<TriageRecord[]>(MOCK_TRIAGE);
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);
  const [showRegModal, setShowRegModal] = useState(false);
  const [showTriageModal, setShowTriageModal] = useState(false);
  const [viewRecord, setViewRecord] = useState<TriageRecord | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  // Patient registration form
  const [regForm, setRegForm] = useState({
    firstName: "", lastName: "", dateOfBirth: "", gender: "Male" as const,
    nationalId: "", phone: "", address: "", nextOfKin: "", nextOfKinPhone: "",
    bloodGroup: "", allergies: "", category: "Outpatient" as const,
    insuranceProvider: "", insuranceNumber: ""
  });

  // Triage form
  const [triageForm, setTriageForm] = useState({
    bloodPressure: "", pulse: "", temperature: "", respiratoryRate: "",
    oxygenSaturation: "", weight: "", height: "",
    chiefComplaint: "", priority: "Less Urgent" as TriagePriority,
    assignedDoctor: "", notes: ""
  });

  const filteredRecords = triageRecords
    .filter((r) =>
      r.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.patientNumber.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);

  const handleRegister = () => {
    if (!regForm.firstName || !regForm.lastName || !regForm.phone) return;
    const count = patients.length + 1;
    const prefix = regForm.category === "Outpatient" ? "OP" : regForm.category === "Inpatient" ? "IP" : "EM";
    const patientNumber = `${prefix}-2024-${String(count).padStart(4, "0")}`;
    const dob = new Date(regForm.dateOfBirth);
    const age = new Date().getFullYear() - dob.getFullYear();
    const newPatient: Patient = {
      id: `p${Date.now()}`,
      patientNumber,
      firstName: regForm.firstName, lastName: regForm.lastName,
      dateOfBirth: regForm.dateOfBirth, age: isNaN(age) ? 0 : age,
      gender: regForm.gender as Patient["gender"],
      maritalStatus: "Single",
      nationalId: regForm.nationalId, phone: regForm.phone,
      address: regForm.address, nextOfKin: regForm.nextOfKin,
      nextOfKinPhone: regForm.nextOfKinPhone,
      bloodGroup: regForm.bloodGroup, allergies: regForm.allergies,
      category: regForm.category,
      insuranceProvider: regForm.insuranceProvider || undefined,
      insuranceNumber: regForm.insuranceNumber || undefined,
      registeredAt: new Date().toISOString(),
      registeredBy: "Nurse Jane Wambui"
    };
    setPatients((prev) => [...prev, newPatient]);
    setSelectedPatient(newPatient);
    setShowRegModal(false);
    setShowTriageModal(true);
  };

  const handleTriage = () => {
    if (!selectedPatient || !triageForm.chiefComplaint) return;
    const w = parseFloat(triageForm.weight);
    const h = parseFloat(triageForm.height) / 100;
    const bmi = h > 0 ? Math.round((w / (h * h)) * 10) / 10 : undefined;
    const newRecord: TriageRecord = {
      id: `t${Date.now()}`,
      patientId: selectedPatient.id,
      patientName: `${selectedPatient.firstName} ${selectedPatient.lastName}`,
      patientNumber: selectedPatient.patientNumber,
      bloodPressure: triageForm.bloodPressure,
      pulse: parseInt(triageForm.pulse) || 0,
      temperature: parseFloat(triageForm.temperature) || 0,
      respiratoryRate: parseInt(triageForm.respiratoryRate) || 0,
      oxygenSaturation: parseInt(triageForm.oxygenSaturation) || 0,
      weight: w || 0, height: parseFloat(triageForm.height) || 0, bmi,
      chiefComplaint: triageForm.chiefComplaint,
      priority: triageForm.priority,
      status: "Waiting",
      triageNurse: "Nurse Jane Wambui",
      assignedDoctor: triageForm.assignedDoctor || undefined,
      visitDate: new Date().toISOString(),
      notes: triageForm.notes || undefined
    };
    setTriageRecords((prev) => [...prev, newRecord]);
    setShowTriageModal(false);
    setSelectedPatient(null);
    setTriageForm({
      bloodPressure: "", pulse: "", temperature: "", respiratoryRate: "",
      oxygenSaturation: "", weight: "", height: "",
      chiefComplaint: "", priority: "Less Urgent", assignedDoctor: "", notes: ""
    });
  };

  const updateStatus = (id: string, status: TriageRecord["status"]) => {
    setTriageRecords((prev) => prev.map((r) => r.id === id ? { ...r, status } : r));
  };

  return (
    <DashboardLayout
      title="Triage"
      subtitle="Patient registration, vitals, and priority queue"
      currentUser={{ name: "Nurse Jane Wambui", role: "triage" }}
      actions={
        <button
          onClick={() => setShowRegModal(true)}
          className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <UserPlus size={16} /> Register Patient
        </button>
      }
    >
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total in Queue", value: triageRecords.filter((r) => r.status !== "Seen").length, color: "bg-blue-50 text-blue-700" },
          { label: "Immediate", value: triageRecords.filter((r) => r.priority === "Immediate").length, color: "bg-red-50 text-red-700" },
          { label: "Urgent", value: triageRecords.filter((r) => r.priority === "Urgent").length, color: "bg-orange-50 text-orange-700" },
          { label: "Seen Today", value: triageRecords.filter((r) => r.status === "Seen").length, color: "bg-green-50 text-green-700" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl p-4 ${s.color.split(" ")[0]}`}>
            <p className="text-slate-500 text-sm">{s.label}</p>
            <p className={`text-3xl font-bold ${s.color.split(" ")[1]}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2 flex-1 max-w-sm">
          <Search size={16} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search patient..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent text-sm outline-none flex-1"
          />
        </div>
      </div>

      {/* Triage Queue */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
          <ClipboardList size={18} className="text-teal-500" />
          <h2 className="font-semibold text-slate-800">Triage Queue</h2>
          <span className="ml-auto text-xs text-slate-400">Sorted by priority</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                {["Patient", "Vitals", "Chief Complaint", "Priority", "Status", "Assigned To", "Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((record) => (
                <tr key={record.id} className={`hover:bg-slate-50 transition-colors ${record.priority === "Immediate" ? "bg-red-50/30" : ""}`}>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-700">{record.patientName}</p>
                    <p className="text-xs text-slate-400">{record.patientNumber}</p>
                    <p className="text-xs text-slate-400">{new Date(record.visitDate).toLocaleTimeString()}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 space-y-0.5">
                    <div className="flex items-center gap-1"><Heart size={11} className="text-red-400" /> BP: {record.bloodPressure}</div>
                    <div className="flex items-center gap-1"><Activity size={11} className="text-blue-400" /> Pulse: {record.pulse} bpm</div>
                    <div className="flex items-center gap-1"><Thermometer size={11} className="text-orange-400" /> Temp: {record.temperature}°C</div>
                    <div className="flex items-center gap-1"><Wind size={11} className="text-teal-400" /> SpO2: {record.oxygenSaturation}%</div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-slate-700 max-w-[150px] truncate" title={record.chiefComplaint}>{record.chiefComplaint}</p>
                    {record.notes && <p className="text-xs text-slate-400 truncate max-w-[150px]">{record.notes}</p>}
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={record.priority} /></td>
                  <td className="px-4 py-3"><StatusBadge status={record.status} /></td>
                  <td className="px-4 py-3 text-xs text-slate-600">{record.assignedDoctor ?? "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => { setViewRecord(record); }}
                        className="p-1.5 text-slate-500 hover:text-teal-600 hover:bg-teal-50 rounded-lg"
                        title="View details"
                      >
                        <Eye size={14} />
                      </button>
                      {record.status === "Waiting" && (
                        <button
                          onClick={() => updateStatus(record.id, "In Progress")}
                          className="text-xs px-2 py-1 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg font-medium"
                        >
                          Start
                        </button>
                      )}
                      {record.status === "In Progress" && (
                        <button
                          onClick={() => updateStatus(record.id, "Seen")}
                          className="text-xs px-2 py-1 bg-green-50 text-green-600 hover:bg-green-100 rounded-lg font-medium"
                        >
                          Mark Seen
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Registered Patients Table */}
      <div className="mt-6 bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
          <Activity size={18} className="text-blue-500" />
          <h2 className="font-semibold text-slate-800">Registered Patients ({patients.length})</h2>
          <button
            onClick={() => { setSelectedPatient(null); setShowTriageModal(true); }}
            className="ml-auto flex items-center gap-1 text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <Plus size={13} /> Add Triage for Existing
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                {["Patient No.", "Name", "Age/Gender", "Category", "Contact", "Insurance", "Registered"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {patients.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs text-teal-700 font-semibold">{p.patientNumber}</td>
                  <td className="px-4 py-3 font-medium text-slate-700">{p.firstName} {p.lastName}</td>
                  <td className="px-4 py-3 text-slate-600">{p.age} yrs / {p.gender}</td>
                  <td className="px-4 py-3"><StatusBadge status={p.category} /></td>
                  <td className="px-4 py-3 text-slate-600">{p.phone}</td>
                  <td className="px-4 py-3 text-slate-600">{p.insuranceProvider ?? "None"}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{new Date(p.registeredAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Patient Registration Modal */}
      <Modal isOpen={showRegModal} onClose={() => setShowRegModal(false)} title="Register New Patient" size="xl">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">First Name *</label>
            <input value={regForm.firstName} onChange={(e) => setRegForm({ ...regForm, firstName: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="First name" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Last Name *</label>
            <input value={regForm.lastName} onChange={(e) => setRegForm({ ...regForm, lastName: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="Last name" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Date of Birth</label>
            <input type="date" value={regForm.dateOfBirth} onChange={(e) => setRegForm({ ...regForm, dateOfBirth: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Gender</label>
            <select value={regForm.gender} onChange={(e) => setRegForm({ ...regForm, gender: e.target.value as typeof regForm.gender })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option>Male</option><option>Female</option><option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">National ID</label>
            <input value={regForm.nationalId} onChange={(e) => setRegForm({ ...regForm, nationalId: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="ID number" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Phone *</label>
            <input value={regForm.phone} onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="07XXXXXXXX" />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Address</label>
            <input value={regForm.address} onChange={(e) => setRegForm({ ...regForm, address: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="Town/Village, County" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Next of Kin</label>
            <input value={regForm.nextOfKin} onChange={(e) => setRegForm({ ...regForm, nextOfKin: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="Name" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Next of Kin Phone</label>
            <input value={regForm.nextOfKinPhone} onChange={(e) => setRegForm({ ...regForm, nextOfKinPhone: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="07XXXXXXXX" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Blood Group</label>
            <select value={regForm.bloodGroup} onChange={(e) => setRegForm({ ...regForm, bloodGroup: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option value="">Unknown</option>
              {["A+","A-","B+","B-","O+","O-","AB+","AB-"].map((bg) => <option key={bg}>{bg}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Known Allergies</label>
            <input value={regForm.allergies} onChange={(e) => setRegForm({ ...regForm, allergies: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="e.g., Penicillin / None" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Patient Category</label>
            <select value={regForm.category} onChange={(e) => setRegForm({ ...regForm, category: e.target.value as typeof regForm.category })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option>Outpatient</option><option>Inpatient</option><option>Emergency</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Insurance Provider</label>
            <select value={regForm.insuranceProvider} onChange={(e) => setRegForm({ ...regForm, insuranceProvider: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option value="">None / Cash</option>
              {["NHIF","AAR","Jubilee","CIC","Madison","UAP","Resolution","Britam"].map((ins) => <option key={ins}>{ins}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Insurance Number</label>
            <input value={regForm.insuranceNumber} onChange={(e) => setRegForm({ ...regForm, insuranceNumber: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="Insurance card number" />
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={handleRegister}
            className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2.5 rounded-lg text-sm transition-colors">
            Register &amp; Proceed to Triage
          </button>
          <button onClick={() => setShowRegModal(false)}
            className="flex-1 border border-slate-300 text-slate-700 font-medium py-2.5 rounded-lg text-sm hover:bg-slate-50 transition-colors">
            Cancel
          </button>
        </div>
      </Modal>

      {/* Triage Assessment Modal */}
      <Modal isOpen={showTriageModal} onClose={() => setShowTriageModal(false)} title="Triage Assessment" size="lg">
        {selectedPatient && (
          <div className="mb-4 p-3 bg-teal-50 rounded-lg border border-teal-100">
            <p className="text-sm font-semibold text-teal-800">{selectedPatient.firstName} {selectedPatient.lastName}</p>
            <p className="text-xs text-teal-600">{selectedPatient.patientNumber} &mdash; {selectedPatient.age} yrs, {selectedPatient.gender}</p>
            {selectedPatient.allergies && selectedPatient.allergies !== "None" && (
              <p className="text-xs text-red-600 mt-1 flex items-center gap-1"><AlertCircle size={11} /> Allergies: {selectedPatient.allergies}</p>
            )}
          </div>
        )}

        {!selectedPatient && (
          <div className="mb-4">
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Select Patient</label>
            <select
              onChange={(e) => {
                const p = patients.find((pt) => pt.id === e.target.value);
                setSelectedPatient(p ?? null);
              }}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="">-- Select a patient --</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>{p.firstName} {p.lastName} ({p.patientNumber})</option>
              ))}
            </select>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Blood Pressure (mmHg)</label>
            <input value={triageForm.bloodPressure} onChange={(e) => setTriageForm({ ...triageForm, bloodPressure: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="e.g. 120/80" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Pulse (bpm)</label>
            <input type="number" value={triageForm.pulse} onChange={(e) => setTriageForm({ ...triageForm, pulse: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="72" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Temperature (°C)</label>
            <input type="number" step="0.1" value={triageForm.temperature} onChange={(e) => setTriageForm({ ...triageForm, temperature: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="37.0" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Respiratory Rate (/min)</label>
            <input type="number" value={triageForm.respiratoryRate} onChange={(e) => setTriageForm({ ...triageForm, respiratoryRate: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="16" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">SpO2 (%)</label>
            <input type="number" value={triageForm.oxygenSaturation} onChange={(e) => setTriageForm({ ...triageForm, oxygenSaturation: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="98" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Weight (kg)</label>
            <input type="number" value={triageForm.weight} onChange={(e) => setTriageForm({ ...triageForm, weight: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="70" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Height (cm)</label>
            <input type="number" value={triageForm.height} onChange={(e) => setTriageForm({ ...triageForm, height: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="170" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Triage Priority</label>
            <select value={triageForm.priority} onChange={(e) => setTriageForm({ ...triageForm, priority: e.target.value as TriagePriority })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option value="Immediate">Immediate (Red)</option>
              <option value="Urgent">Urgent (Orange)</option>
              <option value="Less Urgent">Less Urgent (Yellow)</option>
              <option value="Non-Urgent">Non-Urgent (Green)</option>
            </select>
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Chief Complaint *</label>
            <input value={triageForm.chiefComplaint} onChange={(e) => setTriageForm({ ...triageForm, chiefComplaint: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="Main presenting complaint" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Assign Doctor (Optional)</label>
            <input value={triageForm.assignedDoctor} onChange={(e) => setTriageForm({ ...triageForm, assignedDoctor: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="Doctor name" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Additional Notes</label>
            <input value={triageForm.notes} onChange={(e) => setTriageForm({ ...triageForm, notes: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="Observations" />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={handleTriage}
            className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2.5 rounded-lg text-sm transition-colors">
            Save Triage &amp; Add to Queue
          </button>
          <button onClick={() => setShowTriageModal(false)}
            className="flex-1 border border-slate-300 text-slate-700 font-medium py-2.5 rounded-lg text-sm hover:bg-slate-50 transition-colors">
            Cancel
          </button>
        </div>
      </Modal>

      {/* View Triage Record Modal */}
      {viewRecord && (
        <Modal isOpen={!!viewRecord} onClose={() => setViewRecord(null)} title="Triage Record Details" size="lg">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Patient</p>
                <p className="font-semibold text-slate-800">{viewRecord.patientName}</p>
                <p className="text-sm text-slate-500">{viewRecord.patientNumber}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Priority</p>
                <StatusBadge status={viewRecord.priority} size="md" />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Vital Signs</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Blood Pressure", value: viewRecord.bloodPressure + " mmHg" },
                  { label: "Pulse Rate", value: viewRecord.pulse + " bpm" },
                  { label: "Temperature", value: viewRecord.temperature + "°C" },
                  { label: "Respiratory Rate", value: viewRecord.respiratoryRate + " /min" },
                  { label: "SpO2", value: viewRecord.oxygenSaturation + "%" },
                  { label: "BMI", value: viewRecord.bmi ? viewRecord.bmi.toString() : "N/A" },
                ].map((v) => (
                  <div key={v.label} className="bg-teal-50 rounded-lg p-3">
                    <p className="text-xs text-slate-500">{v.label}</p>
                    <p className="font-semibold text-teal-700">{v.value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Chief Complaint</p>
              <p className="text-slate-700 bg-slate-50 rounded-lg p-3">{viewRecord.chiefComplaint}</p>
            </div>
            {viewRecord.notes && (
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Notes</p>
                <p className="text-slate-700 bg-slate-50 rounded-lg p-3">{viewRecord.notes}</p>
              </div>
            )}
            <div className="grid grid-cols-2 gap-3 text-sm text-slate-600">
              <p><span className="font-medium">Triaged by:</span> {viewRecord.triageNurse}</p>
              <p><span className="font-medium">Assigned to:</span> {viewRecord.assignedDoctor ?? "Not assigned"}</p>
              <p><span className="font-medium">Visit time:</span> {new Date(viewRecord.visitDate).toLocaleString()}</p>
              <p><span className="font-medium">Status:</span> <StatusBadge status={viewRecord.status} /></p>
            </div>
          </div>
        </Modal>
      )}
    </DashboardLayout>
  );
}
