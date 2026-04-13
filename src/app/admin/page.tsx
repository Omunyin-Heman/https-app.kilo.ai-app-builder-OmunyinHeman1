"use client";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import StatCard from "@/components/StatCard";
import StatusBadge from "@/components/StatusBadge";
import {
  Users, ClipboardList, Stethoscope, FlaskConical, Pill,
  Package, ShoppingCart, TrendingUp, AlertTriangle, CheckCircle,
  Clock, Activity
} from "lucide-react";
import { MOCK_PATIENTS, MOCK_TRIAGE, MOCK_CONSULTATIONS, MOCK_PHARMACY_ORDERS, MOCK_LAB_ORDERS, MOCK_DRUGS, MOCK_REQUISITIONS, MOCK_USERS } from "@/lib/store";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "activity">("overview");

  const lowStockDrugs = MOCK_DRUGS.filter((d) => d.status === "Low Stock" || d.status === "Out of Stock");
  const pendingReqs = MOCK_REQUISITIONS.filter((r) => r.status === "Submitted" || r.status === "Draft");
  const todayPatients = MOCK_PATIENTS.filter((p) =>
    p.registeredAt.startsWith("2024-04-13")
  );

  return (
    <DashboardLayout
      title="Admin Dashboard"
      subtitle="Health Management Information System Overview"
      currentUser={{ name: "Admin User", role: "admin" }}
    >
      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Patients" value={MOCK_PATIENTS.length} icon={Users} color="teal" subtitle="All registered" />
        <StatCard title="Today's Patients" value={todayPatients.length} icon={Activity} color="blue" subtitle="New registrations" />
        <StatCard title="Active Staff" value={MOCK_USERS.filter((u) => u.isActive).length} icon={Users} color="green" subtitle="Logged in today" />
        <StatCard title="Low/Out of Stock" value={lowStockDrugs.length} icon={AlertTriangle} color="red" subtitle="Drugs needing restock" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Pending Triage" value={MOCK_TRIAGE.filter((t) => t.status === "Waiting" || t.status === "In Progress").length} icon={ClipboardList} color="orange" />
        <StatCard title="Consultations" value={MOCK_CONSULTATIONS.length} icon={Stethoscope} color="teal" subtitle="Today" />
        <StatCard title="Lab Orders" value={MOCK_LAB_ORDERS.length} icon={FlaskConical} color="purple" subtitle="Pending/Processing" />
        <StatCard title="Pharmacy Orders" value={MOCK_PHARMACY_ORDERS.filter((p) => p.status === "Pending").length} icon={Pill} color="blue" subtitle="Awaiting dispensing" />
      </div>

      {/* Tab toggle */}
      <div className="flex gap-2 mb-5">
        {(["overview", "activity"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
              activeTab === tab
                ? "bg-teal-600 text-white"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {tab === "overview" ? "System Overview" : "Recent Activity"}
          </button>
        ))}
      </div>

      {activeTab === "overview" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Department Status */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <TrendingUp size={18} className="text-teal-500" /> Department Status
            </h3>
            <div className="space-y-3">
              {[
                { name: "Triage", pending: MOCK_TRIAGE.filter((t) => t.status === "Waiting").length, inProgress: MOCK_TRIAGE.filter((t) => t.status === "In Progress").length, color: "bg-orange-500" },
                { name: "Consultation", pending: MOCK_CONSULTATIONS.filter((c) => c.status === "Pending").length, inProgress: MOCK_CONSULTATIONS.filter((c) => c.status === "In Progress").length, color: "bg-teal-500" },
                { name: "Laboratory", pending: MOCK_LAB_ORDERS.filter((l) => l.status === "Pending").length, inProgress: MOCK_LAB_ORDERS.filter((l) => l.status === "Processing").length, color: "bg-purple-500" },
                { name: "Pharmacy", pending: MOCK_PHARMACY_ORDERS.filter((p) => p.status === "Pending").length, inProgress: 0, color: "bg-blue-500" },
              ].map((dept) => (
                <div key={dept.name} className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${dept.color}`} />
                  <span className="text-sm text-slate-700 w-32">{dept.name}</span>
                  <div className="flex-1 bg-slate-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${dept.color}`}
                      style={{ width: `${Math.min(((dept.pending + dept.inProgress) / 5) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500 w-16 text-right">
                    {dept.pending + dept.inProgress} active
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Drug Alerts */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <AlertTriangle size={18} className="text-red-500" /> Drug Stock Alerts
            </h3>
            {lowStockDrugs.length === 0 ? (
              <div className="flex items-center gap-2 text-green-600 text-sm">
                <CheckCircle size={16} /> All drugs at adequate stock levels
              </div>
            ) : (
              <div className="space-y-2">
                {lowStockDrugs.map((d) => (
                  <div key={d.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-slate-700">{d.genericName}</p>
                      <p className="text-xs text-slate-400">{d.strength} &mdash; {d.code}</p>
                    </div>
                    <div className="text-right">
                      <StatusBadge status={d.status} />
                      <p className="text-xs text-slate-400 mt-1">{d.currentStock} {d.unitOfMeasure}s left</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pending Requisitions */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <ShoppingCart size={18} className="text-blue-500" /> Pending Requisitions
            </h3>
            {pendingReqs.length === 0 ? (
              <p className="text-sm text-slate-500">No pending requisitions</p>
            ) : (
              <div className="space-y-2">
                {pendingReqs.map((req) => (
                  <div key={req.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-slate-700">{req.requisitionNumber}</p>
                      <p className="text-xs text-slate-400">{req.department} &mdash; {req.items.length} item(s)</p>
                    </div>
                    <StatusBadge status={req.status} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* User accounts */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Users size={18} className="text-purple-500" /> Staff Accounts
            </h3>
            <div className="space-y-2">
              {MOCK_USERS.map((user) => (
                <div key={user.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-sm">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">{user.name}</p>
                      <p className="text-xs text-slate-400 capitalize">{user.role.replace("_", " ")} &mdash; {user.department}</p>
                    </div>
                  </div>
                  <StatusBadge status={user.isActive ? "Active" : "Inactive"} />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Recent Activity */
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Clock size={18} className="text-teal-500" /> Recent Activity Log
          </h3>
          <div className="space-y-3">
            {[
              { time: "10:35", user: "Dr. James Kariuki", action: "Completed consultation for", subject: "John Kamau (OP-2024-0001)", type: "consultation" },
              { time: "10:30", user: "Dr. James Kariuki", action: "Sent prescription to pharmacy for", subject: "John Kamau", type: "pharmacy" },
              { time: "11:00", user: "Lab Tech Peter Otieno", action: "Collected samples for", subject: "John Kamau (FBC, UEC)", type: "lab" },
              { time: "09:00", user: "Nurse Jane Wambui", action: "Completed triage for", subject: "Faith Achieng - Less Urgent", type: "triage" },
              { time: "08:00", user: "Pharmacist Grace Mwangi", action: "Submitted drug requisition", subject: "REQ-2024-0002", type: "requisition" },
              { time: "07:35", user: "Nurse Jane Wambui", action: "EMERGENCY triage for", subject: "Alice Njoroge - Immediate Priority", type: "emergency" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b border-slate-100 last:border-0">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  item.type === "emergency" ? "bg-red-500" :
                  item.type === "consultation" ? "bg-teal-500" :
                  item.type === "lab" ? "bg-purple-500" :
                  item.type === "pharmacy" ? "bg-blue-500" :
                  item.type === "triage" ? "bg-orange-500" : "bg-gray-400"
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-slate-700">
                    <span className="font-medium">{item.user}</span> &mdash; {item.action}{" "}
                    <span className="text-teal-600 font-medium">{item.subject}</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">Today at {item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
