"use client";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import StatusBadge from "@/components/StatusBadge";
import Modal from "@/components/Modal";
import { MOCK_CONSULTATIONS, MOCK_TRIAGE, MOCK_PATIENTS } from "@/lib/store";
import { Consultation, Diagnosis, Prescription, LabRequest } from "@/lib/types";
import { Plus, Eye, Stethoscope, FlaskConical, Pill, Search, CheckCircle, FileText } from "lucide-react";

export default function DoctorPage() {
  const [consultations, setConsultations] = useState<Consultation[]>(MOCK_CONSULTATIONS);
  const [viewConsult, setViewConsult] = useState<Consultation | null>(null);
  const [showNewConsult, setShowNewConsult] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // New consultation form state
  const [form, setForm] = useState({
    patientId: "",
    triageId: "",
    presentingCondition: "",
    historyOfPresentComplaint: "",
    previousMedicalHistory: "",
    physicalExamination: "",
    clinicalNotes: "",
    referral: "",
    followUpDate: "",
  });

  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [labRequests, setLabRequests] = useState<LabRequest[]>([]);

  // Temp inputs
  const [diagInput, setDiagInput] = useState({ icdCode: "", description: "", type: "Primary" as Diagnosis["type"] });
  const [rxInput, setRxInput] = useState({ drugName: "", dosage: "", frequency: "", duration: "", route: "Oral", quantity: "", instructions: "" });
  const [labInput, setLabInput] = useState({ testName: "", testCode: "", urgency: "Routine" as LabRequest["urgency"], specimen: "Venous blood", notes: "" });

  const patients = MOCK_PATIENTS;
  const triageQueue = MOCK_TRIAGE.filter((t) => t.status === "In Progress" || t.status === "Waiting");

  const filteredConsults = consultations.filter((c) =>
    c.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.patientNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleNewConsult = () => {
    const patient = patients.find((p) => p.id === form.patientId);
    if (!patient || !form.presentingCondition) return;

    const newConsult: Consultation = {
      id: `c${Date.now()}`,
      patientId: patient.id,
      patientName: `${patient.firstName} ${patient.lastName}`,
      patientNumber: patient.patientNumber,
      doctorSpecialty: "General",
      triageId: form.triageId || undefined,
      doctorId: "u3",
      doctorName: "Dr. James Kariuki",
      consultationDate: new Date().toISOString(),
      status: diagnoses.length > 0 ? "Completed" : "In Progress",
      history: {
        presentingCondition: form.presentingCondition,
        historyOfPresentComplaint: form.historyOfPresentComplaint,
        previousMedicalHistory: form.previousMedicalHistory,
        drugHistory: "",
        allergyHistory: "",
        familyHistory: "",
        socialHistory: "",
      },
      physicalExamination: form.physicalExamination,
      diagnoses,
      prescriptions,
      labRequests,
      radiologyRequests: [],
      referral: form.referral || undefined,
      followUpDate: form.followUpDate || undefined,
      clinicalNotes: form.clinicalNotes,
    };
    setConsultations((prev) => [...prev, newConsult]);
    setShowNewConsult(false);
    setForm({ patientId: "", triageId: "", presentingCondition: "", historyOfPresentComplaint: "", previousMedicalHistory: "", physicalExamination: "", clinicalNotes: "", referral: "", followUpDate: "" });
    setDiagnoses([]);
    setPrescriptions([]);
    setLabRequests([]);
  };

  const addDiagnosis = () => {
    if (!diagInput.description) return;
    setDiagnoses((prev) => [...prev, { ...diagInput, id: `d${Date.now()}` } as Diagnosis]);
    setDiagInput({ icdCode: "", description: "", type: "Primary" });
  };

  const addPrescription = () => {
    if (!rxInput.drugName) return;
    setPrescriptions((prev) => [...prev, { ...rxInput, id: `rx${Date.now()}`, quantity: parseInt(rxInput.quantity) || 0 }]);
    setRxInput({ drugName: "", dosage: "", frequency: "", duration: "", route: "Oral", quantity: "", instructions: "" });
  };

  const addLabRequest = () => {
    if (!labInput.testName) return;
    setLabRequests((prev) => [...prev, { ...labInput, id: `lr${Date.now()}` }]);
    setLabInput({ testName: "", testCode: "", urgency: "Routine", specimen: "Venous blood", notes: "" });
  };

  return (
    <DashboardLayout
      title="Doctor Console"
      subtitle="Patient consultations, diagnoses, and clinical management"
      currentUser={{ name: "Dr. James Kariuki", role: "doctor" }}
      actions={
        <button
          onClick={() => setShowNewConsult(true)}
          className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium px-4 py-2 rounded-lg"
        >
          <Plus size={16} /> New Consultation
        </button>
      }
    >
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "In Queue (Triage)", value: triageQueue.length, color: "bg-orange-50 text-orange-700" },
          { label: "My Consultations", value: consultations.length, color: "bg-teal-50 text-teal-700" },
          { label: "Completed Today", value: consultations.filter((c) => c.status === "Completed").length, color: "bg-green-50 text-green-700" },
          { label: "Pending", value: consultations.filter((c) => c.status === "Pending" || c.status === "In Progress").length, color: "bg-blue-50 text-blue-700" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl p-4 ${s.color.split(" ")[0]}`}>
            <p className="text-slate-500 text-sm">{s.label}</p>
            <p className={`text-3xl font-bold ${s.color.split(" ")[1]}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Triage Queue */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Stethoscope size={17} className="text-orange-500" /> Triage Queue
          </h3>
          {triageQueue.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-6">No patients in queue</p>
          ) : (
            <div className="space-y-3">
              {triageQueue.map((t) => (
                <div key={t.id} className="border border-slate-100 rounded-lg p-3 hover:border-teal-200 transition-colors cursor-pointer"
                  onClick={() => {
                    const patient = patients.find((p) => p.id === t.patientId);
                    if (patient) {
                      setForm((f) => ({ ...f, patientId: patient.id, triageId: t.id, chiefComplaint: t.chiefComplaint }));
                      setShowNewConsult(true);
                    }
                  }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-semibold text-slate-700">{t.patientName}</p>
                    <StatusBadge status={t.priority} />
                  </div>
                  <p className="text-xs text-slate-500">{t.patientNumber}</p>
                  <p className="text-xs text-slate-600 mt-1 truncate">{t.chiefComplaint}</p>
                  <div className="text-xs text-slate-400 mt-1.5 grid grid-cols-2 gap-1">
                    <span>BP: {t.bloodPressure}</span>
                    <span>Temp: {t.temperature}°C</span>
                    <span>Pulse: {t.pulse} bpm</span>
                    <span>SpO2: {t.oxygenSaturation}%</span>
                  </div>
                  <p className="text-xs text-teal-600 mt-2 font-medium">Click to start consultation →</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Consultations list */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-3 mb-4">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <FileText size={17} className="text-teal-500" /> Consultations
            </h3>
            <div className="flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-1.5 ml-auto">
              <Search size={14} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-transparent text-sm outline-none w-28"
              />
            </div>
          </div>
          <div className="space-y-3">
            {filteredConsults.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-6">No consultations found</p>
            ) : (
              filteredConsults.map((c) => (
                <div key={c.id} className="border border-slate-100 rounded-lg p-4 hover:border-teal-200 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-slate-700">{c.patientName}</p>
                      <p className="text-xs text-slate-400">{c.patientNumber} &mdash; {new Date(c.consultationDate).toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={c.status} />
                      <button
                        onClick={() => setViewConsult(c)}
                        className="p-1.5 text-slate-500 hover:text-teal-600 hover:bg-teal-50 rounded-lg"
                      >
                        <Eye size={14} />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 mt-2">{c.chiefComplaint}</p>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {c.diagnoses.map((d, i) => (
                      <span key={i} className="text-xs bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full border border-teal-100">
                        {d.icdCode}: {d.description}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Pill size={11} /> {c.prescriptions.length} Rx</span>
                    <span className="flex items-center gap-1"><FlaskConical size={11} /> {c.labRequests.length} Lab</span>
                    <span className="flex items-center gap-1"><CheckCircle size={11} /> {c.doctorName}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* New Consultation Modal */}
      <Modal isOpen={showNewConsult} onClose={() => setShowNewConsult(false)} title="New Consultation" size="xl">
        <div className="space-y-5">
          {/* Patient Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Select Patient *</label>
            <select
              value={form.patientId}
              onChange={(e) => setForm({ ...form, patientId: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="">-- Select patient --</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>{p.firstName} {p.lastName} ({p.patientNumber})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Chief Complaint *</label>
            <input value={form.presentingCondition} onChange={(e) => setForm({ ...form, presentingCondition: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Main presenting complaint" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">History of Present Complaint</label>
            <textarea value={form.historyOfPresentComplaint} onChange={(e) => setForm({ ...form, historyOfPresentComplaint: e.target.value })}
              rows={3}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
              placeholder="Detailed history..." />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Physical Examination Findings</label>
            <textarea value={form.physicalExamination} onChange={(e) => setForm({ ...form, physicalExamination: e.target.value })}
              rows={2}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
              placeholder="Examination findings..." />
          </div>

          {/* Diagnoses */}
          <div className="border border-slate-200 rounded-xl p-4">
            <h4 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <CheckCircle size={15} className="text-teal-500" /> Diagnoses
            </h4>
            <div className="grid grid-cols-3 gap-2 mb-2">
              <input value={diagInput.icdCode} onChange={(e) => setDiagInput({ ...diagInput, icdCode: e.target.value })}
                className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="ICD Code (e.g. I10)" />
              <input value={diagInput.description} onChange={(e) => setDiagInput({ ...diagInput, description: e.target.value })}
                className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Diagnosis description" />
              <div className="flex gap-1">
                <select value={diagInput.type} onChange={(e) => setDiagInput({ ...diagInput, type: e.target.value as Diagnosis["type"] })}
                  className="flex-1 border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
                  <option>Primary</option><option>Secondary</option><option>Complication</option>
                </select>
                <button onClick={addDiagnosis} className="bg-teal-500 hover:bg-teal-600 text-white px-2 rounded-lg"><Plus size={15} /></button>
              </div>
            </div>
            {diagnoses.map((d, i) => (
              <div key={i} className="flex items-center gap-2 text-sm bg-teal-50 rounded-lg px-3 py-1.5 mb-1">
                <span className="font-mono text-teal-700 font-semibold">{d.icdCode}</span>
                <span className="text-slate-700">{d.description}</span>
                <span className="text-xs text-slate-400">({d.type})</span>
                <button onClick={() => setDiagnoses((prev) => prev.filter((_, idx) => idx !== i))} className="ml-auto text-red-400 hover:text-red-600 text-xs">Remove</button>
              </div>
            ))}
          </div>

          {/* Prescriptions */}
          <div className="border border-slate-200 rounded-xl p-4">
            <h4 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <Pill size={15} className="text-blue-500" /> Prescriptions
            </h4>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <input value={rxInput.drugName} onChange={(e) => setRxInput({ ...rxInput, drugName: e.target.value })}
                className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Drug name *" />
              <input value={rxInput.dosage} onChange={(e) => setRxInput({ ...rxInput, dosage: e.target.value })}
                className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Dosage (e.g. 500mg)" />
              <input value={rxInput.frequency} onChange={(e) => setRxInput({ ...rxInput, frequency: e.target.value })}
                className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Frequency (e.g. TDS)" />
              <input value={rxInput.duration} onChange={(e) => setRxInput({ ...rxInput, duration: e.target.value })}
                className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Duration (e.g. 5 days)" />
              <select value={rxInput.route} onChange={(e) => setRxInput({ ...rxInput, route: e.target.value })}
                className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
                {["Oral","IV","IM","SC","Topical","Inhalation","Sublingual","Rectal"].map((r) => <option key={r}>{r}</option>)}
              </select>
              <div className="flex gap-1">
                <input type="number" value={rxInput.quantity} onChange={(e) => setRxInput({ ...rxInput, quantity: e.target.value })}
                  className="flex-1 border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="Qty" />
                <button onClick={addPrescription} className="bg-blue-500 hover:bg-blue-600 text-white px-2 rounded-lg"><Plus size={15} /></button>
              </div>
            </div>
            {prescriptions.map((rx, i) => (
              <div key={i} className="flex items-center gap-2 text-sm bg-blue-50 rounded-lg px-3 py-1.5 mb-1">
                <span className="font-medium text-blue-700">{rx.drugName}</span>
                <span className="text-slate-600">{rx.dosage} &mdash; {rx.frequency} &times; {rx.duration}</span>
                <span className="text-slate-400">{rx.route}</span>
                <span className="text-slate-400">Qty: {rx.quantity}</span>
                <button onClick={() => setPrescriptions((prev) => prev.filter((_, idx) => idx !== i))} className="ml-auto text-red-400 hover:text-red-600 text-xs">Remove</button>
              </div>
            ))}
          </div>

          {/* Lab Requests */}
          <div className="border border-slate-200 rounded-xl p-4">
            <h4 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <FlaskConical size={15} className="text-purple-500" /> Lab Investigations
            </h4>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <input value={labInput.testName} onChange={(e) => setLabInput({ ...labInput, testName: e.target.value })}
                className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Test name *" />
              <input value={labInput.testCode} onChange={(e) => setLabInput({ ...labInput, testCode: e.target.value })}
                className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Test code (e.g. FBC)" />
              <select value={labInput.specimen} onChange={(e) => setLabInput({ ...labInput, specimen: e.target.value })}
                className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
                {["Venous blood","Urine","Stool","Sputum","Swab","CSF","Biopsy"].map((s) => <option key={s}>{s}</option>)}
              </select>
              <div className="flex gap-1">
                <select value={labInput.urgency} onChange={(e) => setLabInput({ ...labInput, urgency: e.target.value as LabRequest["urgency"] })}
                  className="flex-1 border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
                  <option>Routine</option><option>Urgent</option><option>STAT</option>
                </select>
                <button onClick={addLabRequest} className="bg-purple-500 hover:bg-purple-600 text-white px-2 rounded-lg"><Plus size={15} /></button>
              </div>
            </div>
            {labRequests.map((lr, i) => (
              <div key={i} className="flex items-center gap-2 text-sm bg-purple-50 rounded-lg px-3 py-1.5 mb-1">
                <span className="font-medium text-purple-700">{lr.testName}</span>
                <span className="text-slate-500 font-mono text-xs">{lr.testCode}</span>
                <StatusBadge status={lr.urgency} />
                <span className="text-slate-400">{lr.specimen}</span>
                <button onClick={() => setLabRequests((prev) => prev.filter((_, idx) => idx !== i))} className="ml-auto text-red-400 hover:text-red-600 text-xs">Remove</button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Referral (if any)</label>
              <input value={form.referral} onChange={(e) => setForm({ ...form, referral: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Specialist / Department" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Follow-up Date</label>
              <input type="date" value={form.followUpDate} onChange={(e) => setForm({ ...form, followUpDate: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Clinical Notes / Plan</label>
            <textarea value={form.clinicalNotes} onChange={(e) => setForm({ ...form, clinicalNotes: e.target.value })}
              rows={3}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
              placeholder="Management plan and clinical notes..." />
          </div>

          <div className="flex gap-3">
            <button onClick={handleNewConsult}
              className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2.5 rounded-lg text-sm">
              Save Consultation
            </button>
            <button onClick={() => setShowNewConsult(false)}
              className="flex-1 border border-slate-300 text-slate-700 font-medium py-2.5 rounded-lg text-sm hover:bg-slate-50">
              Cancel
            </button>
          </div>
        </div>
      </Modal>

      {/* View Consultation Modal */}
      {viewConsult && (
        <Modal isOpen={!!viewConsult} onClose={() => setViewConsult(null)} title="Consultation Details" size="xl">
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Patient</p>
                <p className="font-semibold text-slate-800">{viewConsult.patientName}</p>
                <p className="text-sm text-slate-500">{viewConsult.patientNumber}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Doctor</p>
                <p className="font-semibold text-slate-800">{viewConsult.doctorName}</p>
                <p className="text-sm text-slate-500">{new Date(viewConsult.consultationDate).toLocaleString()}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Chief Complaint</p>
              <p className="text-slate-700 bg-slate-50 rounded-lg p-3">{viewConsult.chiefComplaint}</p>
            </div>

            {viewConsult.historyOfPresentIllness && (
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">History of Present Illness</p>
                <p className="text-slate-700 bg-slate-50 rounded-lg p-3">{viewConsult.historyOfPresentIllness}</p>
              </div>
            )}

            {viewConsult.physicalExamination && (
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Physical Examination</p>
                <p className="text-slate-700 bg-slate-50 rounded-lg p-3">{viewConsult.physicalExamination}</p>
              </div>
            )}

            {viewConsult.diagnoses.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Diagnoses</p>
                <div className="space-y-1.5">
                  {viewConsult.diagnoses.map((d, i) => (
                    <div key={i} className="flex items-center gap-3 bg-teal-50 rounded-lg p-2.5">
                      <span className="font-mono font-bold text-teal-700 text-sm">{d.icdCode}</span>
                      <span className="text-slate-700 text-sm">{d.description}</span>
                      <span className="ml-auto text-xs text-slate-400">{d.type}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {viewConsult.prescriptions.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Prescriptions</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-blue-50">
                      <tr>
                        {["Drug", "Dosage", "Frequency", "Duration", "Route", "Qty"].map((h) => (
                          <th key={h} className="text-left px-3 py-2 text-xs text-blue-700 font-semibold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {viewConsult.prescriptions.map((rx) => (
                        <tr key={rx.id} className="border-b border-blue-50">
                          <td className="px-3 py-2 font-medium text-blue-800">{rx.drugName}</td>
                          <td className="px-3 py-2 text-slate-600">{rx.dosage}</td>
                          <td className="px-3 py-2 text-slate-600">{rx.frequency}</td>
                          <td className="px-3 py-2 text-slate-600">{rx.duration}</td>
                          <td className="px-3 py-2 text-slate-600">{rx.route}</td>
                          <td className="px-3 py-2 text-slate-600">{rx.quantity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {viewConsult.labRequests.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Lab Investigations Requested</p>
                <div className="space-y-1.5">
                  {viewConsult.labRequests.map((lr) => (
                    <div key={lr.id} className="flex items-center gap-3 bg-purple-50 rounded-lg p-2.5">
                      <span className="font-semibold text-purple-700 text-sm">{lr.testName}</span>
                      <span className="font-mono text-xs text-slate-500">{lr.testCode}</span>
                      <StatusBadge status={lr.urgency} />
                      <span className="text-sm text-slate-500">{lr.specimen}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {viewConsult.clinicalNotes && (
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Clinical Notes</p>
                <p className="text-slate-700 bg-slate-50 rounded-lg p-3">{viewConsult.clinicalNotes}</p>
              </div>
            )}

            {(viewConsult.followUpDate || viewConsult.referral) && (
              <div className="grid grid-cols-2 gap-3">
                {viewConsult.followUpDate && (
                  <div className="bg-green-50 rounded-lg p-3">
                    <p className="text-xs text-slate-500">Follow-up Date</p>
                    <p className="font-semibold text-green-700">{viewConsult.followUpDate}</p>
                  </div>
                )}
                {viewConsult.referral && (
                  <div className="bg-orange-50 rounded-lg p-3">
                    <p className="text-xs text-slate-500">Referral</p>
                    <p className="font-semibold text-orange-700">{viewConsult.referral}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </Modal>
      )}
    </DashboardLayout>
  );
}
