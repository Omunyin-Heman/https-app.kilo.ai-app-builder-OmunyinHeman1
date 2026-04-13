"use client";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import StatusBadge from "@/components/StatusBadge";
import Modal from "@/components/Modal";
import { MOCK_USERS } from "@/lib/store";
import { User, UserRole } from "@/lib/types";
import { Plus, Edit2, Users } from "lucide-react";

const ROLE_LABELS: Record<UserRole, string> = {
  admin: "Administrator",
  triage: "Triage Nurse",
  doctor: "Doctor",
  pharmacist: "Pharmacist",
  lab_technician: "Lab Technician",
  nurse: "Nurse",
  nurse_assistant: "Nurse Assistant",
  physiotherapist: "Physiotherapist",
  ortho_trauma: "Ortho & Trauma",
  occ_therapist: "Occupational Therapist",
  nutritionist: "Nutritionist",
  radiology: "Radiology Tech",
  xray: "X-Ray Tech",
  front_office: "Front Office",
  claims: "Claims Officer",
  procurement: "Procurement Officer",
  store: "Store Keeper",
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [form, setForm] = useState({
    name: "", role: "triage" as UserRole, email: "", phone: "", department: ""
  });

  const handleOpen = (user?: User) => {
    if (user) {
      setEditUser(user);
      setForm({ name: user.name, role: user.role, email: user.email, phone: user.phone, department: user.department });
    } else {
      setEditUser(null);
      setForm({ name: "", role: "triage", email: "", phone: "", department: "" });
    }
    setShowModal(true);
  };

  const handleSave = () => {
    if (editUser) {
      setUsers((prev) => prev.map((u) => u.id === editUser.id ? { ...u, ...form } : u));
    } else {
      const newUser: User = {
        id: `u${Date.now()}`, ...form, isActive: true, createdAt: new Date().toISOString().split("T")[0]
      };
      setUsers((prev) => [...prev, newUser]);
    }
    setShowModal(false);
  };

  const toggleActive = (id: string) => {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, isActive: !u.isActive } : u));
  };

  return (
    <DashboardLayout
      title="User Management"
      subtitle="Manage HMIS staff accounts and roles"
      currentUser={{ name: "Admin User", role: "admin" }}
      actions={
        <button
          onClick={() => handleOpen()}
          className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={16} /> Add User
        </button>
      }
    >
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
          <Users size={18} className="text-teal-500" />
          <h2 className="font-semibold text-slate-800">Staff Directory ({users.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                {["Name", "Role", "Department", "Email", "Phone", "Status", "Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-sm">
                        {user.name.charAt(0)}
                      </div>
                      <span className="font-medium text-slate-700">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{ROLE_LABELS[user.role]}</td>
                  <td className="px-4 py-3 text-slate-600">{user.department}</td>
                  <td className="px-4 py-3 text-slate-600">{user.email}</td>
                  <td className="px-4 py-3 text-slate-600">{user.phone}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={user.isActive ? "Active" : "Inactive"} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpen(user)}
                        className="p-1.5 text-slate-500 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => toggleActive(user.id)}
                        className={`text-xs px-2 py-1 rounded-lg font-medium transition-colors ${
                          user.isActive
                            ? "bg-red-50 text-red-600 hover:bg-red-100"
                            : "bg-green-50 text-green-600 hover:bg-green-100"
                        }`}
                      >
                        {user.isActive ? "Deactivate" : "Activate"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editUser ? "Edit User" : "Add New User"}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Dr. / Nurse / Staff Name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              {Object.entries(ROLE_LABELS).map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
            <input
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="e.g., General Medicine"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="user@hmis.go.ke"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="07XXXXXXXX"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleSave}
              className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 rounded-lg text-sm transition-colors"
            >
              {editUser ? "Update User" : "Create User"}
            </button>
            <button
              onClick={() => setShowModal(false)}
              className="flex-1 border border-slate-300 text-slate-700 font-medium py-2 rounded-lg text-sm hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
