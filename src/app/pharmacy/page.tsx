"use client";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import StatusBadge from "@/components/StatusBadge";
import Modal from "@/components/Modal";
import { MOCK_PHARMACY_ORDERS, MOCK_DRUGS } from "@/lib/store";
import { PharmacyOrder, PrescriptionStatus } from "@/lib/types";
import { Pill, Eye, CheckCircle, AlertTriangle, Package, Search, Clock } from "lucide-react";

export default function PharmacyPage() {
  const [orders, setOrders] = useState<PharmacyOrder[]>(MOCK_PHARMACY_ORDERS);
  const [drugs] = useState(MOCK_DRUGS);
  const [viewOrder, setViewOrder] = useState<PharmacyOrder | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<PrescriptionStatus | "All">("All");
  const [dispenseNote, setDispenseNote] = useState("");

  const filtered = orders.filter((o) => {
    const matchSearch =
      o.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.patientNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === "All" || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleDispense = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status: "Dispensed", dispensedBy: "Pharmacist Grace Mwangi", dispensedAt: new Date().toISOString(), notes: dispenseNote || undefined }
          : o
      )
    );
    setViewOrder(null);
    setDispenseNote("");
  };

  const handleHold = (orderId: string) => {
    setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status: "On Hold" } : o));
  };

  const lowStock = drugs.filter((d) => d.status === "Low Stock" || d.status === "Out of Stock");

  return (
    <DashboardLayout
      title="Pharmacy"
      subtitle="Prescription dispensing and drug management"
      currentUser={{ name: "Pharmacist Grace Mwangi", role: "pharmacist" }}
    >
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Pending Orders", value: orders.filter((o) => o.status === "Pending").length, color: "bg-yellow-50 text-yellow-700", icon: Clock },
          { label: "Dispensed Today", value: orders.filter((o) => o.status === "Dispensed").length, color: "bg-green-50 text-green-700", icon: CheckCircle },
          { label: "On Hold", value: orders.filter((o) => o.status === "On Hold").length, color: "bg-gray-50 text-gray-700", icon: AlertTriangle },
          { label: "Low/Out of Stock", value: lowStock.length, color: "bg-red-50 text-red-700", icon: Package },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl p-4 ${s.color.split(" ")[0]} flex items-center gap-3`}>
            <s.icon size={20} className={s.color.split(" ")[1]} />
            <div>
              <p className="text-slate-500 text-sm">{s.label}</p>
              <p className={`text-2xl font-bold ${s.color.split(" ")[1]}`}>{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Prescriptions Queue */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-1.5">
                  <Search size={14} className="text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search patient..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-transparent text-sm outline-none w-32"
                  />
                </div>
                <div className="flex gap-1 ml-auto flex-wrap">
                  {(["All", "Pending", "Dispensed", "On Hold", "Partial", "Cancelled"] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setFilterStatus(s)}
                      className={`text-xs px-2.5 py-1.5 rounded-lg font-medium transition-colors ${
                        filterStatus === s ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <Pill size={32} className="mx-auto mb-2 opacity-40" />
                <p>No prescription orders found</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filtered.map((order) => (
                  <div key={order.id} className="px-5 py-4 hover:bg-slate-50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-slate-700">{order.patientName}</p>
                        <p className="text-xs text-slate-400">{order.patientNumber} &mdash; {order.doctorName}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{new Date(order.createdAt).toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={order.status} />
                        <button
                          onClick={() => setViewOrder(order)}
                          className="p-1.5 text-slate-500 hover:text-teal-600 hover:bg-teal-50 rounded-lg"
                        >
                          <Eye size={14} />
                        </button>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {order.prescriptions.map((rx) => (
                        <span key={rx.id} className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full border border-blue-100">
                          {rx.drugName} {rx.dosage} &times; {rx.quantity}
                        </span>
                      ))}
                    </div>
                    {order.status === "Pending" && (
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => setViewOrder(order)}
                          className="text-xs bg-teal-600 hover:bg-teal-700 text-white px-3 py-1.5 rounded-lg font-medium transition-colors"
                        >
                          Dispense
                        </button>
                        <button
                          onClick={() => handleHold(order.id)}
                          className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg font-medium transition-colors"
                        >
                          Put on Hold
                        </button>
                      </div>
                    )}
                    {order.status === "Dispensed" && (
                      <p className="text-xs text-green-600 mt-1.5 flex items-center gap-1">
                        <CheckCircle size={11} /> Dispensed by {order.dispensedBy} at {order.dispensedAt ? new Date(order.dispensedAt).toLocaleTimeString() : ""}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Drug Stock Alerts */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <AlertTriangle size={17} className="text-orange-500" /> Stock Alerts
            </h3>
            {lowStock.length === 0 ? (
              <p className="text-sm text-slate-400">All drugs are adequately stocked</p>
            ) : (
              <div className="space-y-2.5">
                {lowStock.map((d) => (
                  <div key={d.id} className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-700">{d.genericName}</p>
                      <p className="text-xs text-slate-400">{d.strength} &mdash; {d.formulation}</p>
                      <p className="text-xs font-semibold text-red-600 mt-0.5">
                        {d.currentStock} {d.unitOfMeasure}s remaining
                      </p>
                    </div>
                    <StatusBadge status={d.status} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Package size={17} className="text-teal-500" /> Drug Inventory
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Total Drug Types</span>
                <span className="font-semibold text-slate-800">{drugs.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">In Stock</span>
                <span className="font-semibold text-green-600">{drugs.filter((d) => d.status === "In Stock").length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Low Stock</span>
                <span className="font-semibold text-yellow-600">{drugs.filter((d) => d.status === "Low Stock").length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Out of Stock</span>
                <span className="font-semibold text-red-600">{drugs.filter((d) => d.status === "Out of Stock").length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dispense Modal */}
      {viewOrder && (
        <Modal isOpen={!!viewOrder} onClose={() => setViewOrder(null)} title="Prescription Details" size="lg">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Patient</p>
                <p className="font-semibold text-slate-800">{viewOrder.patientName}</p>
                <p className="text-sm text-slate-500">{viewOrder.patientNumber}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Prescribing Doctor</p>
                <p className="font-semibold text-slate-800">{viewOrder.doctorName}</p>
                <p className="text-sm text-slate-500">{new Date(viewOrder.createdAt).toLocaleString()}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Prescribed Medications</p>
              <div className="space-y-2">
                {viewOrder.prescriptions.map((rx) => {
                  const drug = drugs.find((d) => d.genericName.toLowerCase() === rx.drugName.toLowerCase());
                  const available = drug ? drug.currentStock >= rx.quantity : true;
                  return (
                    <div key={rx.id} className={`border rounded-xl p-3 ${available ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-slate-800">{rx.drugName}</p>
                          <p className="text-sm text-slate-600">{rx.dosage} &mdash; {rx.frequency} &mdash; {rx.duration}</p>
                          <p className="text-sm text-slate-600">Route: {rx.route} | Qty: <span className="font-semibold">{rx.quantity}</span></p>
                          {rx.instructions && <p className="text-xs text-slate-500 mt-1 italic">{rx.instructions}</p>}
                        </div>
                        <div className="text-right">
                          {drug ? (
                            <>
                              <p className={`text-xs font-semibold ${available ? "text-green-600" : "text-red-600"}`}>
                                {available ? "In Stock" : "Insufficient Stock"}
                              </p>
                              <p className="text-xs text-slate-500">Available: {drug.currentStock}</p>
                            </>
                          ) : (
                            <p className="text-xs text-orange-600">Not in formulary</p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {viewOrder.status === "Pending" && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Dispensing Notes</label>
                  <textarea
                    value={dispenseNote}
                    onChange={(e) => setDispenseNote(e.target.value)}
                    rows={2}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
                    placeholder="Any notes for the patient..."
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleDispense(viewOrder.id)}
                    className="flex-1 flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2.5 rounded-lg text-sm"
                  >
                    <CheckCircle size={15} /> Confirm Dispense
                  </button>
                  <button
                    onClick={() => { handleHold(viewOrder.id); setViewOrder(null); }}
                    className="flex-1 border border-slate-300 text-slate-700 font-medium py-2.5 rounded-lg text-sm hover:bg-slate-50"
                  >
                    Put on Hold
                  </button>
                </div>
              </>
            )}

            {viewOrder.status === "Dispensed" && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-green-800">Dispensed</p>
                  <p className="text-sm text-green-600">By {viewOrder.dispensedBy} at {viewOrder.dispensedAt ? new Date(viewOrder.dispensedAt).toLocaleString() : ""}</p>
                  {viewOrder.notes && <p className="text-xs text-green-600 mt-0.5">{viewOrder.notes}</p>}
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}
    </DashboardLayout>
  );
}
