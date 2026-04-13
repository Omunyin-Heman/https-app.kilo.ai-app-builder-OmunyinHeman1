"use client";
// ============================================================
// Radiology Module - Imaging requests and results
// ============================================================
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  Scan, FileImage, Clock, CheckCircle, AlertCircle, 
  Share2, Search, Filter
} from "lucide-react";
import { 
  RadiologyOrder, RadiologyModality
} from "@/lib/types";
import { MOCK_RADIOLOGY_ORDERS, MOCK_PATIENTS } from "@/lib/store";

const MODALITIES: RadiologyModality[] = ["X-Ray", "CT", "MRI", "Ultrasound", "Mammography"];

export default function RadiologyPage() {
  const [orders, setOrders] = useState<RadiologyOrder[]>(MOCK_RADIOLOGY_ORDERS);
  const [filter, setFilter] = useState<"all" | "Pending" | "Completed">("all");
  const [selectedOrder, setSelectedOrder] = useState<RadiologyOrder | null>(null);

  const filteredOrders = orders.filter(o => filter === "all" || o.status === filter);
  const pendingOrders = orders.filter(o => o.status === "Pending");
  const completedOrders = orders.filter(o => o.status === "Completed");

  const handleUpdateStatus = (orderId: string, status: RadiologyOrder["status"]) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status, performedAt: new Date().toISOString() } : o));
  };

  const handleShareResults = (order: RadiologyOrder) => {
    setOrders(orders.map(o => o.id === order.id ? { ...o, sharedToDoctor: true, sharedAt: new Date().toISOString() } : o));
  };

  return (
    <DashboardLayout title="Radiology" currentUser={{ name: "Radiology Tech John Maina", role: "radiology" }}>
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-100 text-sm">Total Requests</p>
                <p className="text-2xl font-bold">{orders.length}</p>
              </div>
              <Scan className="w-8 h-8 text-cyan-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-100 text-sm">Pending</p>
                <p className="text-2xl font-bold">{pendingOrders.length}</p>
              </div>
              <Clock className="w-8 h-8 text-amber-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Completed</p>
                <p className="text-2xl font-bold">{completedOrders.length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-violet-100 text-sm">Shared to Doctor</p>
                <p className="text-2xl font-bold">{orders.filter(o => o.sharedToDoctor).length}</p>
              </div>
              <Share2 className="w-8 h-8 text-violet-200" />
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg ${filter === "all" ? "bg-cyan-600 text-white" : "bg-white border"}`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("Pending")}
            className={`px-4 py-2 rounded-lg ${filter === "Pending" ? "bg-cyan-600 text-white" : "bg-white border"}`}
          >
            Pending
          </button>
          <button
            onClick={() => setFilter("Completed")}
            className={`px-4 py-2 rounded-lg ${filter === "Completed" ? "bg-cyan-600 text-white" : "bg-white border"}`}
          >
            Completed
          </button>
        </div>

        {/* Orders */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">Patient</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Modality</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Body Part</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Clinical Indication</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Urgency</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredOrders.map(order => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">{order.patientName}</td>
                    <td className="px-4 py-3 text-sm">
                      <span className="px-2 py-1 bg-cyan-100 text-cyan-700 rounded text-xs">{order.modality}</span>
                    </td>
                    <td className="px-4 py-3 text-sm">{order.bodyPart}</td>
                    <td className="px-4 py-3 text-sm">{order.clinicalIndication}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs ${
                        order.urgency === "STAT" ? "bg-red-100 text-red-700" :
                        order.urgency === "Urgent" ? "bg-amber-100 text-amber-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>
                        {order.urgency}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        order.status === "Completed" ? "bg-green-100 text-green-700" :
                        order.status === "Pending" ? "bg-amber-100 text-amber-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        {order.status === "Pending" && (
                          <button
                            onClick={() => handleUpdateStatus(order.id, "Completed")}
                            className="px-2 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700"
                          >
                            Complete
                          </button>
                        )}
                        {order.status === "Completed" && !order.sharedToDoctor && (
                          <button
                            onClick={() => handleShareResults(order)}
                            className="px-2 py-1 text-xs bg-violet-600 text-white rounded hover:bg-violet-700 flex items-center gap-1"
                          >
                            <Share2 className="w-3 h-3" /> Share
                          </button>
                        )}
                        {order.sharedToDoctor && (
                          <span className="text-xs text-green-600 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" /> Shared
                          </span>
                        )}
                      </div>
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