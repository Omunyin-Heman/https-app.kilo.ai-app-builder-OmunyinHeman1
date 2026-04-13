"use client";
// ============================================================
// Admin Backend - System Control Panel
// ============================================================
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  Settings, Shield, Database, Users, Activity, 
  FileText, Bell, Globe, Lock, Server
} from "lucide-react";
import { MOCK_SYSTEM_SETTINGS, MOCK_USERS } from "@/lib/store";
import { USER_ROLES } from "@/lib/types";
import { useEffect } from "react";
import { UserRole } from "@/lib/types";

export default function BackendPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "users" | "modules" | "settings">("overview");
  const [settings, setSettings] = useState(MOCK_SYSTEM_SETTINGS);
  const [auditLog, setAuditLog] = useState([
    { id: 1, action: "User Login", user: "doctor@hmis.go.ke", time: "2026-04-13 10:30:00" },
    { id: 2, action: "Patient Registered", user: "front@hmis.go.ke", time: "2026-04-13 10:15:00" },
    { id: 3, action: "Lab Result Updated", user: "lab@hmis.go.ke", time: "2026-04-13 09:45:00" },
    { id: 4, action: "Prescription Dispensed", user: "pharmacy@hmis.go.ke", time: "2026-04-13 09:30:00" },
    { id: 5, action: "User Created", user: "admin@hmis.go.ke", time: "2026-04-13 09:00:00" },
  ]);

  const toggleModule = (module: string) => {
    const modules = settings.enabledModules.includes(module)
      ? settings.enabledModules.filter(m => m !== module)
      : [...settings.enabledModules, module];
    setSettings({ ...settings, enabledModules: modules });
  };

  return (
    <DashboardLayout title="Admin Control Panel" currentUser={{ name: "Admin User", role: "admin" }}>
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-slate-500 to-slate-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-100 text-sm">Total Users</p>
                <p className="text-2xl font-bold">{MOCK_USERS.length}</p>
              </div>
              <Users className="w-8 h-8 text-slate-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-teal-100 text-sm">Active Modules</p>
                <p className="text-2xl font-bold">{settings.enabledModules.length}</p>
              </div>
              <Activity className="w-8 h-8 text-teal-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-violet-100 text-sm">Insurance Providers</p>
                <p className="text-2xl font-bold">{settings.insuranceProviders.length}</p>
              </div>
              <Shield className="w-8 h-8 text-violet-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-rose-100 text-sm">Maintenance Mode</p>
                <p className="text-2xl font-bold">{settings.maintenanceMode ? "ON" : "OFF"}</p>
              </div>
                <Server className="w-8 h-8 text-rose-200" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2 ${activeTab === "overview" ? "border-b-2 border-slate-600 font-medium" : "text-gray-500"}`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`px-4 py-2 ${activeTab === "users" ? "border-b-2 border-slate-600 font-medium" : "text-gray-500"}`}
          >
            User Management
          </button>
          <button
            onClick={() => setActiveTab("modules")}
            className={`px-4 py-2 ${activeTab === "modules" ? "border-b-2 border-slate-600 font-medium" : "text-gray-500"}`}
          >
            Module Settings
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`px-4 py-2 ${activeTab === "settings" ? "border-b-2 border-slate-600 font-medium" : "text-gray-500"}`}
          >
            System Settings
          </button>
        </div>

        {/* Tabs Content */}
        {activeTab === "overview" && (
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-4 border-b">
              <h3 className="font-medium flex items-center gap-2">
                <Activity className="w-5 h-5" /> System Audit Log
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">#</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Action</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">User</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {auditLog.map(log => (
                    <tr key={log.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm">{log.id}</td>
                      <td className="px-4 py-3 text-sm">{log.action}</td>
                      <td className="px-4 py-3 text-sm font-mono text-gray-500">{log.user}</td>
                      <td className="px-4 py-3 text-sm">{log.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "users" && (
          <div className="bg-white rounded-xl shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">Name</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Role</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Department</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Email</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {MOCK_USERS.map(user => (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-medium">{user.name}</td>
                      <td className="px-4 py-3 text-sm">
                        <span className="px-2 py-1 rounded text-xs" style={{ backgroundColor: USER_ROLES.find(r => r.id === user.role)?.color + "20", color: USER_ROLES.find(r => r.id === user.role)?.color }}>
                          {USER_ROLES.find(r => r.id === user.role)?.label || user.role}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">{user.department}</td>
                      <td className="px-4 py-3 text-sm font-mono text-gray-500">{user.email}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${user.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                          {user.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "modules" && (
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-4">
              <h3 className="font-medium mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5" /> Enable/Disable Modules
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { id: "front_office", name: "Front Office", icon: Users },
                  { id: "triage", name: "Triage", icon: Activity },
                  { id: "doctor", name: "Doctor Console", icon: Activity },
                  { id: "pharmacy", name: "Pharmacy", icon: Activity },
                  { id: "lab", name: "Laboratory", icon: Activity },
                  { id: "radiology", name: "Radiology", icon: Activity },
                  { id: "claims", name: "Claims & Billing", icon: Activity },
                  { id: "nutrition", name: "Nutrition", icon: Activity },
                  { id: "store", name: "Store", icon: Activity },
                  { id: "procurement", name: "Procurement", icon: Activity },
                  { id: "admin", name: "Admin", icon: Activity },
                ].map(module => (
                  <div key={module.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm font-medium">{module.name}</span>
                    <button
                      onClick={() => toggleModule(module.id)}
                      className={`w-12 h-6 rounded-full transition-colors ${
                        settings.enabledModules.includes(module.id) ? "bg-green-500" : "bg-gray-300"
                      }`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                        settings.enabledModules.includes(module.id) ? "translate-x-6" : "translate-x-0.5"
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Hospital Name</label>
              <input
                type="text"
                value={settings.hospitalName}
                onChange={e => setSettings({...settings, hospitalName: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone</label>
              <input
                type="text"
                value={settings.phone}
                onChange={e => setSettings({...settings, phone: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="text"
                value={settings.email}
                onChange={e => setSettings({...settings, email: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Address</label>
              <input
                type="text"
                value={settings.address}
                onChange={e => setSettings({...settings, address: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div className="flex items-center gap-3 p-4 border rounded-lg">
              <Lock className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                <p className="font-medium">Maintenance Mode</p>
                <p className="text-sm text-gray-500">When enabled, only admins can access the system</p>
              </div>
              <button
                onClick={() => setSettings({...settings, maintenanceMode: !settings.maintenanceMode})}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.maintenanceMode ? "bg-red-500" : "bg-gray-300"
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  settings.maintenanceMode ? "translate-x-6" : "translate-x-0.5"
                }`} />
              </button>
            </div>
            <button className="w-full px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700">
              Save Settings
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}