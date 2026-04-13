"use client";
// ============================================================
// Front Office Module - Patient Registration & Doctor Assignment
// ============================================================
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  Users, UserCheck, Calendar, FileText, Search, 
  Plus, ChevronRight, Clock, AlertCircle, ArrowRight
} from "lucide-react";
import { 
  Patient, ClinicCategory, Gender, PatientCategory, MaritalStatus
} from "@/lib/types";
import { MOCK_USERS, MOCK_PATIENTS } from "@/lib/store";

const CLINIC_CATEGORIES: ClinicCategory[] = [
  "General", "Ortho & Trauma", "Physiotherapy", 
  "Occupational Therapy", "Nutrition", "Dental", 
  "Cardiology", "Pediatrics", "Gynecology"
];

const DOCTORS = MOCK_USERS.filter(u => 
  ["doctor", "ortho_trauma", "physiotherapist", "occ_therapist", "nutritionist"].includes(u.role)
);

export default function FrontOfficePage() {
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);
  const [showRegister, setShowRegister] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ClinicCategory>("General");
  const [newPatient, setNewPatient] = useState<{
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    gender: Gender;
    nationalId: string;
    phone: string;
    address: string;
    nextOfKin: string;
    nextOfKinPhone: string;
    bloodGroup: string;
    allergies: string;
    category: PatientCategory;
    insuranceProvider: string;
    insuranceNumber: string;
    maritalStatus: MaritalStatus;
    visitDate: string;
  }>({
    firstName: "", lastName: "", dateOfBirth: "", gender: "Male",
    nationalId: "", phone: "", address: "", nextOfKin: "", nextOfKinPhone: "",
    bloodGroup: "", allergies: "", category: "Outpatient", 
    insuranceProvider: "", insuranceNumber: "", maritalStatus: "Single", visitDate: new Date().toISOString().split("T")[0]
  });
  const [assignDoctor, setAssignDoctor] = useState<{patientId: string; doctorId: string} | null>(null);

  const filteredPatients = patients.filter(p => 
    p.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.patientNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const todayPatients = patients.filter(p => p.visitDate === new Date().toISOString().split("T")[0]);

  const handleRegister = () => {
    const patientNumber = `${newPatient.category === "Outpatient" ? "OP" : newPatient.category === "Inpatient" ? "IP" : "EM"}-2026-${String(patients.length + 1).padStart(4, "0")}`;
    const age = new Date().getFullYear() - new Date(newPatient.dateOfBirth).getFullYear();
    
    const patient: Patient = {
      id: `p${Date.now()}`,
      patientNumber,
      ...newPatient,
      age,
      clinicCategory: selectedCategory,
      registeredAt: new Date().toISOString(),
      registeredBy: "Front Office Mary Atieno"
    };
    
    setPatients([...patients, patient]);
    setShowRegister(false);
    setNewPatient({
      firstName: "", lastName: "", dateOfBirth: "", gender: "Male" as const,
      nationalId: "", phone: "", address: "", nextOfKin: "", nextOfKinPhone: "",
      bloodGroup: "", allergies: "", category: "Outpatient" as const, insuranceProvider: "", insuranceNumber: "",
      maritalStatus: "Single" as const, visitDate: new Date().toISOString().split("T")[0]
    });
  };

  const handleAssignDoctor = (patientId: string, doctorId: string) => {
    const doctor = DOCTORS.find(d => d.id === doctorId);
    setPatients(patients.map(p => 
      p.id === patientId ? { ...p, assignedDoctor: doctorId, assignedDoctorName: doctor?.name, tokenNumber: `A${String(patients.filter(pat => pat.tokenNumber).length + 1).padStart(3, "0")}` } : p
    ));
    setAssignDoctor(null);
  };

  return (
    <DashboardLayout title="Front Office" currentUser={{ name: "Front Office Mary Atieno", role: "front_office" }}>
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-100 text-sm">Today's Patients</p>
                <p className="text-2xl font-bold">{todayPatients.length}</p>
              </div>
              <Users className="w-8 h-8 text-indigo-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-teal-100 text-sm">Pending Queue</p>
                <p className="text-2xl font-bold">{todayPatients.filter(p => !p.assignedDoctor).length}</p>
              </div>
              <Clock className="w-8 h-8 text-teal-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-100 text-sm">With Doctor</p>
                <p className="text-2xl font-bold">{todayPatients.filter(p => p.assignedDoctor).length}</p>
              </div>
              <UserCheck className="w-8 h-8 text-amber-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-rose-100 text-sm">Emergency</p>
                <p className="text-2xl font-bold">{todayPatients.filter(p => p.category === "Emergency").length}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-rose-200" />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setShowRegister(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            <Plus className="w-4 h-4" /> Register Patient
          </button>
        </div>

        {/* Register Modal */}
        {showRegister && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold mb-4">New Patient Registration</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">First Name</label>
                  <input
                    type="text"
                    value={newPatient.firstName}
                    onChange={e => setNewPatient({...newPatient, firstName: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Last Name</label>
                  <input
                    type="text"
                    value={newPatient.lastName}
                    onChange={e => setNewPatient({...newPatient, lastName: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Date of Birth</label>
                  <input
                    type="date"
                    value={newPatient.dateOfBirth}
                    onChange={e => setNewPatient({...newPatient, dateOfBirth: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Gender</label>
                  <select
                    value={newPatient.gender}
                    onChange={e => setNewPatient({...newPatient, gender: e.target.value as Gender})}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">National ID</label>
                  <input
                    type="text"
                    value={newPatient.nationalId}
                    onChange={e => setNewPatient({...newPatient, nationalId: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone</label>
                  <input
                    type="text"
                    value={newPatient.phone}
                    onChange={e => setNewPatient({...newPatient, phone: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">Address</label>
                  <input
                    type="text"
                    value={newPatient.address}
                    onChange={e => setNewPatient({...newPatient, address: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Next of Kin</label>
                  <input
                    type="text"
                    value={newPatient.nextOfKin}
                    onChange={e => setNewPatient({...newPatient, nextOfKin: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Next of Kin Phone</label>
                  <input
                    type="text"
                    value={newPatient.nextOfKinPhone}
                    onChange={e => setNewPatient({...newPatient, nextOfKinPhone: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    value={newPatient.category}
                    onChange={e => setNewPatient({...newPatient, category: e.target.value as PatientCategory})}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="Outpatient">Outpatient</option>
                    <option value="Inpatient">Inpatient</option>
                    <option value="Emergency">Emergency</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Clinic/Specialty</label>
                  <select
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value as ClinicCategory)}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    {CLINIC_CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Blood Group</label>
                  <select
                    value={newPatient.bloodGroup}
                    onChange={e => setNewPatient({...newPatient, bloodGroup: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="">Select</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Allergies</label>
                  <input
                    type="text"
                    value={newPatient.allergies}
                    onChange={e => setNewPatient({...newPatient, allergies: e.target.value})}
                    placeholder="Known allergies"
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Insurance Provider</label>
                  <input
                    type="text"
                    value={newPatient.insuranceProvider}
                    onChange={e => setNewPatient({...newPatient, insuranceProvider: e.target.value})}
                    placeholder="e.g., NHIF, AAR"
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Insurance Number</label>
                  <input
                    type="text"
                    value={newPatient.insuranceNumber}
                    onChange={e => setNewPatient({...newPatient, insuranceNumber: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleRegister}
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Register Patient
                </button>
                <button
                  onClick={() => setShowRegister(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Patient List */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-4 border-b flex flex-wrap gap-3 items-center">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search patients..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">Patient #</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Category</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Clinic</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Doctor</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Token</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredPatients.slice(0, 20).map(patient => (
                  <tr key={patient.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">{patient.patientNumber}</td>
                    <td className="px-4 py-3 text-sm">{patient.firstName} {patient.lastName}</td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        patient.category === "Emergency" ? "bg-red-100 text-red-700" :
                        patient.category === "Inpatient" ? "bg-blue-100 text-blue-700" :
                        "bg-green-100 text-green-700"
                      }`}>
                        {patient.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">{patient.clinicCategory || "-"}</td>
                    <td className="px-4 py-3 text-sm">{patient.assignedDoctorName || <span className="text-gray-400">Not assigned</span>}</td>
                    <td className="px-4 py-3 text-sm font-medium">{patient.tokenNumber || "-"}</td>
                    <td className="px-4 py-3">
                      {!patient.assignedDoctor ? (
                        assignDoctor?.patientId === patient.id ? (
                          <select
                            value=""
                            onChange={e => handleAssignDoctor(patient.id, e.target.value)}
                            className="px-2 py-1 border rounded text-sm"
                          >
                            <option value="">Select Doctor</option>
                            {DOCTORS.map(d => (
                              <option key={d.id} value={d.id}>{d.name} - {d.department}</option>
                            ))}
                          </select>
                        ) : (
                          <button
                            onClick={() => setAssignDoctor({patientId: patient.id, doctorId: ""})}
                            className="px-3 py-1 bg-teal-600 text-white text-sm rounded hover:bg-teal-700"
                          >
                            Assign Doctor
                          </button>
                        )
                      ) : (
                        <span className="text-green-600 text-sm flex items-center gap-1">
                          <UserCheck className="w-4 h-4" /> Assigned
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}