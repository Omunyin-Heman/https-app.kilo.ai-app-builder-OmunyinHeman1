"use client";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import StatusBadge from "@/components/StatusBadge";
import Modal from "@/components/Modal";
import { MOCK_REQUISITIONS, MOCK_DRUGS } from "@/lib/store";
import { Requisition, RequisitionItem, RequisitionStatus, RequisitionType } from "@/lib/types";
import {
  Plus, Eye, ShoppingCart, CheckCircle, XCircle,
  Send, Package, Search, ChevronDown, ChevronUp
} from "lucide-react";

export default function RequisitionsPage() {
  const [requisitions, setRequisitions] = useState<Requisition[]>(MOCK_REQUISITIONS);
  const [drugs] = useState(MOCK_DRUGS);
  const [viewReq, setViewReq] = useState<Requisition | null>(null);
  const [showNewModal, setShowNewModal] = useState(false);
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [selectedReq, setSelectedReq] = useState<Requisition | null>(null);
  const [approvedQtys, setApprovedQtys] = useState<Record<string, number>>({});
  const [rejectionReason, setRejectionReason] = useState("");
  const [action, setAction] = useState<"approve" | "reject">("approve");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<RequisitionStatus | "All">("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // New Requisition form
  const [form, setForm] = useState({
    type: "Drug" as RequisitionType,
    department: "",
    notes: "",
  });
  const [items, setItems] = useState<RequisitionItem[]>([]);
  const [itemInput, setItemInput] = useState({
    drugId: "", itemName: "", itemCode: "", requestedQuantity: "", unitOfMeasure: "", reason: ""
  });

  const filtered = requisitions.filter((r) => {
    const matchSearch =
      r.requisitionNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.requestedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === "All" || r.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const addItem = () => {
    if (!itemInput.itemName || !itemInput.requestedQuantity) return;
    const drug = drugs.find((d) => d.id === itemInput.drugId);
    setItems((prev) => [...prev, {
      id: `ri${Date.now()}`,
      drugId: itemInput.drugId || undefined,
      itemName: drug ? drug.genericName : itemInput.itemName,
      itemCode: drug ? drug.code : itemInput.itemCode,
      requestedQuantity: parseInt(itemInput.requestedQuantity) || 0,
      unitOfMeasure: drug ? drug.unitOfMeasure : itemInput.unitOfMeasure,
      reason: itemInput.reason || undefined
    }]);
    setItemInput({ drugId: "", itemName: "", itemCode: "", requestedQuantity: "", unitOfMeasure: "", reason: "" });
  };

  const handleSubmitRequisition = (saveAs: "Draft" | "Submitted") => {
    if (!form.department || items.length === 0) return;
    const count = requisitions.length + 1;
    const newReq: Requisition = {
      id: `req${Date.now()}`,
      requisitionNumber: `REQ-2024-${String(count).padStart(4, "0")}`,
      type: form.type,
      department: form.department,
      requestedBy: "Pharmacist Grace Mwangi",
      requestedAt: new Date().toISOString(),
      status: saveAs,
      items,
      notes: form.notes || undefined
    };
    setRequisitions((prev) => [...prev, newReq]);
    setShowNewModal(false);
    setForm({ type: "Drug", department: "", notes: "" });
    setItems([]);
  };

  const openApproval = (req: Requisition, act: "approve" | "reject") => {
    setSelectedReq(req);
    setAction(act);
    const qtys: Record<string, number> = {};
    req.items.forEach((item) => { qtys[item.id] = item.requestedQuantity; });
    setApprovedQtys(qtys);
    setRejectionReason("");
    setShowApproveModal(true);
  };

  const handleApproval = () => {
    if (!selectedReq) return;
    setRequisitions((prev) =>
      prev.map((r) => {
        if (r.id !== selectedReq.id) return r;
        if (action === "approve") {
          return {
            ...r,
            status: "Approved",
            approvedBy: "Admin User",
            approvedAt: new Date().toISOString(),
            items: r.items.map((item) => ({ ...item, approvedQuantity: approvedQtys[item.id] ?? item.requestedQuantity }))
          };
        } else {
          return {
            ...r,
            status: "Rejected",
            rejectionReason
          };
        }
      })
    );
    setShowApproveModal(false);
  };

  const issueRequisition = (id: string) => {
    setRequisitions((prev) =>
      prev.map((r) =>
        r.id === id ? {
          ...r, status: "Issued",
          issuedBy: "Admin User", issuedAt: new Date().toISOString(),
          items: r.items.map((item) => ({ ...item, issuedQuantity: item.approvedQuantity ?? item.requestedQuantity }))
        } : r
      )
    );
  };

  const receiveRequisition = (id: string) => {
    setRequisitions((prev) => prev.map((r) => r.id === id ? { ...r, status: "Received" } : r));
  };

  const statusCounts = (status: RequisitionStatus) => requisitions.filter((r) => r.status === status).length;

  return (
    <DashboardLayout
      title="Requisitions"
      subtitle="Drug and supply requisition management"
      currentUser={{ name: "Admin User", role: "admin" }}
      actions={
        <button
          onClick={() => setShowNewModal(true)}
          className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium px-4 py-2 rounded-lg"
        >
          <Plus size={16} /> New Requisition
        </button>
      }
    >
      {/* Stats */}
      <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {([["Draft", "bg-gray-50 text-gray-600"], ["Submitted", "bg-blue-50 text-blue-700"], ["Approved", "bg-green-50 text-green-700"], ["Rejected", "bg-red-50 text-red-700"], ["Issued", "bg-teal-50 text-teal-700"], ["Received", "bg-emerald-50 text-emerald-700"]] as [RequisitionStatus, string][]).map(([s, c]) => (
          <div key={s} className={`rounded-xl p-3 ${c.split(" ")[0]}`}>
            <p className="text-slate-400 text-xs">{s}</p>
            <p className={`text-2xl font-bold ${c.split(" ")[1]}`}>{statusCounts(s)}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2">
          <Search size={14} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search requisitions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent text-sm outline-none w-36"
          />
        </div>
        <div className="flex gap-1 flex-wrap">
          {(["All", "Draft", "Submitted", "Approved", "Rejected", "Issued", "Received"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`text-xs px-2.5 py-1.5 rounded-lg font-medium transition-colors ${
                filterStatus === s ? "bg-teal-600 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Requisitions List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 text-center py-12 text-slate-400">
            <ShoppingCart size={32} className="mx-auto mb-2 opacity-40" />
            <p>No requisitions found</p>
          </div>
        ) : (
          filtered.map((req) => (
            <div key={req.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div
                className="px-5 py-4 flex items-center justify-between cursor-pointer hover:bg-slate-50"
                onClick={() => setExpandedId(expandedId === req.id ? null : req.id)}
              >
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-semibold text-slate-800">{req.requisitionNumber}</p>
                    <p className="text-xs text-slate-400">{req.department} &mdash; {req.requestedBy}</p>
                    <p className="text-xs text-slate-400">{new Date(req.requestedAt).toLocaleString()}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{req.type}</span>
                    <StatusBadge status={req.status} />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">{req.items.length} item(s)</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); setViewReq(req); }}
                    className="p-1.5 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg"
                  >
                    <Eye size={14} />
                  </button>
                  {expandedId === req.id ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
                </div>
              </div>

              {/* Expanded view with action buttons */}
              {expandedId === req.id && (
                <div className="border-t border-slate-100 px-5 py-4">
                  {/* Items */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Items</p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-slate-50">
                            {["Item", "Code", "Requested", "Approved", "Issued", "UoM", "Reason"].map((h) => (
                              <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-slate-500">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {req.items.map((item) => (
                            <tr key={item.id} className="border-b border-slate-50">
                              <td className="px-3 py-2 font-medium text-slate-700">{item.itemName}</td>
                              <td className="px-3 py-2 font-mono text-xs text-slate-500">{item.itemCode ?? "—"}</td>
                              <td className="px-3 py-2 text-slate-600">{item.requestedQuantity}</td>
                              <td className="px-3 py-2 text-green-600 font-medium">{item.approvedQuantity ?? "—"}</td>
                              <td className="px-3 py-2 text-teal-600 font-medium">{item.issuedQuantity ?? "—"}</td>
                              <td className="px-3 py-2 text-slate-500">{item.unitOfMeasure}</td>
                              <td className="px-3 py-2 text-slate-500 text-xs">{item.reason ?? "—"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Status-based actions */}
                  <div className="flex gap-2 flex-wrap">
                    {req.status === "Draft" && (
                      <button
                        onClick={() => setRequisitions((prev) => prev.map((r) => r.id === req.id ? { ...r, status: "Submitted" } : r))}
                        className="flex items-center gap-1.5 text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg font-medium"
                      >
                        <Send size={12} /> Submit
                      </button>
                    )}
                    {req.status === "Submitted" && (
                      <>
                        <button
                          onClick={() => openApproval(req, "approve")}
                          className="flex items-center gap-1.5 text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg font-medium"
                        >
                          <CheckCircle size={12} /> Approve
                        </button>
                        <button
                          onClick={() => openApproval(req, "reject")}
                          className="flex items-center gap-1.5 text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg font-medium"
                        >
                          <XCircle size={12} /> Reject
                        </button>
                      </>
                    )}
                    {req.status === "Approved" && (
                      <button
                        onClick={() => issueRequisition(req.id)}
                        className="flex items-center gap-1.5 text-xs bg-teal-600 hover:bg-teal-700 text-white px-3 py-1.5 rounded-lg font-medium"
                      >
                        <Package size={12} /> Issue
                      </button>
                    )}
                    {req.status === "Issued" && (
                      <button
                        onClick={() => receiveRequisition(req.id)}
                        className="flex items-center gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg font-medium"
                      >
                        <CheckCircle size={12} /> Confirm Receipt
                      </button>
                    )}
                  </div>

                  {req.approvedBy && (
                    <p className="text-xs text-green-600 mt-2">
                      Approved by {req.approvedBy} on {req.approvedAt ? new Date(req.approvedAt).toLocaleString() : ""}
                    </p>
                  )}
                  {req.rejectionReason && (
                    <p className="text-xs text-red-600 mt-2 flex items-center gap-1">
                      <XCircle size={11} /> Rejection reason: {req.rejectionReason}
                    </p>
                  )}
                  {req.notes && <p className="text-xs text-slate-500 mt-1">Notes: {req.notes}</p>}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* New Requisition Modal */}
      <Modal isOpen={showNewModal} onClose={() => setShowNewModal(false)} title="New Requisition" size="xl">
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as RequisitionType })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option>Drug</option><option>Supplies</option><option>Equipment</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Department *</label>
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="">Select department</option>
                {["Pharmacy", "Laboratory", "Triage", "General Medicine", "Paediatrics", "Theatre", "Administration"].map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Add Items */}
          <div className="border border-slate-200 rounded-xl p-4">
            <h4 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <Package size={15} className="text-teal-500" /> Requisition Items
            </h4>

            {form.type === "Drug" ? (
              <div className="grid grid-cols-2 gap-2 mb-3">
                <select
                  value={itemInput.drugId}
                  onChange={(e) => {
                    const drug = drugs.find((d) => d.id === e.target.value);
                    setItemInput({
                      ...itemInput, drugId: e.target.value,
                      itemName: drug ? drug.genericName : "",
                      itemCode: drug ? drug.code : "",
                      unitOfMeasure: drug ? drug.unitOfMeasure : ""
                    });
                  }}
                  className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">Select drug from formulary</option>
                  {drugs.map((d) => <option key={d.id} value={d.id}>{d.genericName} ({d.strength}) - Stock: {d.currentStock}</option>)}
                </select>
                <input
                  value={itemInput.requestedQuantity}
                  onChange={(e) => setItemInput({ ...itemInput, requestedQuantity: e.target.value })}
                  type="number"
                  className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="Quantity *"
                />
                <input
                  value={itemInput.reason}
                  onChange={(e) => setItemInput({ ...itemInput, reason: e.target.value })}
                  className="col-span-2 border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="Reason for requisition"
                />
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 mb-3">
                <input value={itemInput.itemName} onChange={(e) => setItemInput({ ...itemInput, itemName: e.target.value })}
                  className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="Item name *" />
                <input value={itemInput.itemCode} onChange={(e) => setItemInput({ ...itemInput, itemCode: e.target.value })}
                  className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="Item code" />
                <input type="number" value={itemInput.requestedQuantity} onChange={(e) => setItemInput({ ...itemInput, requestedQuantity: e.target.value })}
                  className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="Quantity *" />
                <input value={itemInput.unitOfMeasure} onChange={(e) => setItemInput({ ...itemInput, unitOfMeasure: e.target.value })}
                  className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="Unit of measure" />
                <input value={itemInput.reason} onChange={(e) => setItemInput({ ...itemInput, reason: e.target.value })}
                  className="col-span-2 border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="Reason" />
              </div>
            )}

            <button onClick={addItem}
              className="flex items-center gap-1.5 text-sm bg-teal-50 hover:bg-teal-100 text-teal-700 px-3 py-1.5 rounded-lg font-medium">
              <Plus size={14} /> Add Item
            </button>

            {items.length > 0 && (
              <div className="mt-3 space-y-1.5">
                {items.map((item, i) => (
                  <div key={item.id} className="flex items-center gap-3 bg-slate-50 rounded-lg px-3 py-2 text-sm">
                    <span className="font-medium text-slate-700">{item.itemName}</span>
                    <span className="text-slate-500">{item.requestedQuantity} {item.unitOfMeasure}</span>
                    {item.reason && <span className="text-slate-400 text-xs">({item.reason})</span>}
                    <button onClick={() => setItems((prev) => prev.filter((_, idx) => idx !== i))} className="ml-auto text-red-400 hover:text-red-600 text-xs">Remove</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Notes</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={2}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
              placeholder="Additional notes..."
            />
          </div>

          <div className="flex gap-3">
            <button onClick={() => handleSubmitRequisition("Draft")}
              className="flex-1 border border-slate-300 text-slate-700 font-medium py-2.5 rounded-lg text-sm hover:bg-slate-50">
              Save as Draft
            </button>
            <button onClick={() => handleSubmitRequisition("Submitted")}
              className="flex-1 flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2.5 rounded-lg text-sm">
              <Send size={15} /> Submit Requisition
            </button>
          </div>
        </div>
      </Modal>

      {/* Approve/Reject Modal */}
      {selectedReq && (
        <Modal isOpen={showApproveModal} onClose={() => setShowApproveModal(false)} title={action === "approve" ? "Approve Requisition" : "Reject Requisition"} size="lg">
          <div className="space-y-4">
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="font-semibold text-slate-800">{selectedReq.requisitionNumber}</p>
              <p className="text-sm text-slate-500">{selectedReq.department} &mdash; {selectedReq.requestedBy}</p>
            </div>

            {action === "approve" ? (
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Set Approved Quantities</p>
                <div className="space-y-2">
                  {selectedReq.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <p className="flex-1 text-sm text-slate-700">{item.itemName}</p>
                      <span className="text-xs text-slate-400">Requested: {item.requestedQuantity}</span>
                      <input
                        type="number"
                        value={approvedQtys[item.id] ?? item.requestedQuantity}
                        onChange={(e) => setApprovedQtys({ ...approvedQtys, [item.id]: parseInt(e.target.value) || 0 })}
                        className="w-24 border border-slate-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-right"
                      />
                      <span className="text-xs text-slate-400">{item.unitOfMeasure}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Rejection Reason *</label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  rows={3}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
                  placeholder="Reason for rejection..."
                />
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleApproval}
                className={`flex-1 text-white font-medium py-2.5 rounded-lg text-sm flex items-center justify-center gap-2 ${
                  action === "approve" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {action === "approve" ? <><CheckCircle size={15} /> Approve</> : <><XCircle size={15} /> Reject</>}
              </button>
              <button onClick={() => setShowApproveModal(false)}
                className="flex-1 border border-slate-300 text-slate-700 font-medium py-2.5 rounded-lg text-sm hover:bg-slate-50">
                Cancel
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* View Requisition Modal */}
      {viewReq && (
        <Modal isOpen={!!viewReq} onClose={() => setViewReq(null)} title="Requisition Details" size="lg">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Requisition No.</p>
                <p className="font-bold text-teal-700">{viewReq.requisitionNumber}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Status</p>
                <StatusBadge status={viewReq.status} size="md" />
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Department</p>
                <p className="font-semibold text-slate-800">{viewReq.department}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Requested By</p>
                <p className="font-semibold text-slate-800">{viewReq.requestedBy}</p>
                <p className="text-xs text-slate-500">{new Date(viewReq.requestedAt).toLocaleString()}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Items</p>
              <table className="w-full text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    {["Item", "Code", "Requested", "Approved", "Issued", "UoM"].map((h) => (
                      <th key={h} className="text-left px-3 py-2 text-xs text-slate-500 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {viewReq.items.map((item) => (
                    <tr key={item.id} className="border-b border-slate-100">
                      <td className="px-3 py-2 font-medium text-slate-700">{item.itemName}</td>
                      <td className="px-3 py-2 font-mono text-xs text-slate-500">{item.itemCode ?? "—"}</td>
                      <td className="px-3 py-2">{item.requestedQuantity}</td>
                      <td className="px-3 py-2 text-green-600">{item.approvedQuantity ?? "—"}</td>
                      <td className="px-3 py-2 text-teal-600">{item.issuedQuantity ?? "—"}</td>
                      <td className="px-3 py-2 text-slate-500">{item.unitOfMeasure}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {viewReq.notes && <p className="text-sm text-slate-600 bg-slate-50 rounded-lg p-3">{viewReq.notes}</p>}
            {viewReq.approvedBy && (
              <p className="text-sm text-green-600 flex items-center gap-1"><CheckCircle size={14} /> Approved by {viewReq.approvedBy}</p>
            )}
            {viewReq.rejectionReason && (
              <p className="text-sm text-red-600 flex items-center gap-1"><XCircle size={14} /> {viewReq.rejectionReason}</p>
            )}
          </div>
        </Modal>
      )}
    </DashboardLayout>
  );
}
