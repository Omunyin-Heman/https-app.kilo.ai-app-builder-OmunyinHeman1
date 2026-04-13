"use client";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import StatusBadge from "@/components/StatusBadge";
import Modal from "@/components/Modal";
import { MOCK_LAB_ORDERS } from "@/lib/store";
import { LabOrder, LabTestResult, LabTestStatus } from "@/lib/types";
import { FlaskConical, Eye, Plus, CheckCircle, Search, Activity } from "lucide-react";

const LAB_REFERENCE_RANGES: Record<string, { unit: string; range: string }> = {
  "Haemoglobin": { unit: "g/dL", range: "Male: 13.5-17.5 | Female: 12-16" },
  "WBC": { unit: "×10³/μL", range: "4.5-11.0" },
  "Platelets": { unit: "×10³/μL", range: "150-400" },
  "Sodium": { unit: "mmol/L", range: "136-145" },
  "Potassium": { unit: "mmol/L", range: "3.5-5.0" },
  "Urea": { unit: "mmol/L", range: "2.5-7.8" },
  "Creatinine": { unit: "μmol/L", range: "Male: 62-115 | Female: 44-97" },
  "Random Blood Sugar": { unit: "mmol/L", range: "4.0-7.8" },
  "Malaria RDT": { unit: "", range: "Negative" },
};

export default function LabPage() {
  const [labOrders, setLabOrders] = useState<LabOrder[]>(MOCK_LAB_ORDERS);
  const [viewOrder, setViewOrder] = useState<LabOrder | null>(null);
  const [showResultModal, setShowResultModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<LabTestStatus | "All">("All");

  // Result entry
  const [results, setResults] = useState<LabTestResult[]>([]);
  const [resultInput, setResultInput] = useState({
    parameter: "", value: "", unit: "", referenceRange: "", flag: "Normal" as LabTestResult["flag"]
  });
  const [remarks, setRemarks] = useState("");

  const filtered = labOrders.filter((o) => {
    const matchSearch =
      o.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.patientNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === "All" || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const updateStatus = (id: string, status: LabTestStatus) => {
    setLabOrders((prev) =>
      prev.map((o) =>
        o.id === id ? {
          ...o, status,
          ...(status === "Sample Collected" ? { sampleCollectedBy: "Lab Tech Peter Otieno", sampleCollectedAt: new Date().toISOString() } : {}),
          ...(status === "Processing" ? { processedBy: "Lab Tech Peter Otieno", processedAt: new Date().toISOString() } : {}),
        } : o
      )
    );
  };

  const openResultEntry = (orderId: string) => {
    setSelectedOrderId(orderId);
    setResults([]);
    setRemarks("");
    setShowResultModal(true);
  };

  const addResult = () => {
    if (!resultInput.parameter || !resultInput.value) return;
    setResults((prev) => [...prev, { ...resultInput }]);
    setResultInput({ parameter: "", value: "", unit: "", referenceRange: "", flag: "Normal" });
  };

  const submitResults = () => {
    setLabOrders((prev) =>
      prev.map((o) =>
        o.id === selectedOrderId ? {
          ...o, status: "Completed", results, remarks,
          processedBy: "Lab Tech Peter Otieno", processedAt: new Date().toISOString()
        } : o
      )
    );
    setShowResultModal(false);
  };

  const autofillRange = (parameter: string) => {
    const ref = LAB_REFERENCE_RANGES[parameter];
    if (ref) {
      setResultInput((prev) => ({ ...prev, unit: ref.unit, referenceRange: ref.range }));
    }
  };

  return (
    <DashboardLayout
      title="Laboratory"
      subtitle="Lab test requests, sample processing, and results"
      currentUser={{ name: "Lab Tech Peter Otieno", role: "lab_technician" }}
    >
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {(["Pending", "Sample Collected", "Processing", "Completed", "Rejected"] as LabTestStatus[]).map((s) => {
          const count = labOrders.filter((o) => o.status === s).length;
          const colors: Record<string, string> = {
            Pending: "bg-yellow-50 text-yellow-700",
            "Sample Collected": "bg-blue-50 text-blue-700",
            Processing: "bg-indigo-50 text-indigo-700",
            Completed: "bg-green-50 text-green-700",
            Rejected: "bg-red-50 text-red-700",
          };
          return (
            <div key={s} className={`rounded-xl p-4 ${colors[s].split(" ")[0]}`}>
              <p className="text-slate-500 text-xs">{s}</p>
              <p className={`text-2xl font-bold ${colors[s].split(" ")[1]}`}>{count}</p>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap mb-4">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2">
          <Search size={14} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search patient..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent text-sm outline-none w-32"
          />
        </div>
        <div className="flex gap-1 flex-wrap">
          {(["All", "Pending", "Sample Collected", "Processing", "Completed", "Rejected"] as const).map((s) => (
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

      {/* Lab Orders */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
          <FlaskConical size={17} className="text-purple-500" />
          <h2 className="font-semibold text-slate-800">Lab Orders ({filtered.length})</h2>
        </div>
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            <FlaskConical size={32} className="mx-auto mb-2 opacity-40" />
            <p>No lab orders found</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.map((order) => (
              <div key={order.id} className="px-5 py-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-slate-700">{order.patientName}</p>
                    <p className="text-xs text-slate-400">{order.patientNumber} &mdash; Req. by {order.doctorName}</p>
                    <p className="text-xs text-slate-400">{new Date(order.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={order.status} />
                    <button onClick={() => setViewOrder(order)} className="p-1.5 text-slate-500 hover:text-purple-600 hover:bg-purple-50 rounded-lg">
                      <Eye size={14} />
                    </button>
                  </div>
                </div>

                {/* Tests list */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {order.tests.map((t) => (
                    <span key={t.id} className="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full border border-purple-100">
                      {t.testName} ({t.urgency})
                    </span>
                  ))}
                </div>

                {/* Action buttons based on status */}
                <div className="flex gap-2">
                  {order.status === "Pending" && (
                    <button
                      onClick={() => updateStatus(order.id, "Sample Collected")}
                      className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg font-medium"
                    >
                      Collect Sample
                    </button>
                  )}
                  {order.status === "Sample Collected" && (
                    <button
                      onClick={() => updateStatus(order.id, "Processing")}
                      className="text-xs bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg font-medium"
                    >
                      Start Processing
                    </button>
                  )}
                  {order.status === "Processing" && (
                    <button
                      onClick={() => openResultEntry(order.id)}
                      className="text-xs bg-teal-600 hover:bg-teal-700 text-white px-3 py-1.5 rounded-lg font-medium flex items-center gap-1"
                    >
                      <Plus size={12} /> Enter Results
                    </button>
                  )}
                  {order.status === "Completed" && (
                    <span className="text-xs text-green-600 flex items-center gap-1">
                      <CheckCircle size={12} /> Results ready &mdash; {order.processedAt ? new Date(order.processedAt).toLocaleTimeString() : ""}
                    </span>
                  )}
                  {order.status === "Sample Collected" && (
                    <span className="text-xs text-slate-500">
                      Collected by {order.sampleCollectedBy} at {order.sampleCollectedAt ? new Date(order.sampleCollectedAt).toLocaleTimeString() : ""}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* View Order Modal */}
      {viewOrder && (
        <Modal isOpen={!!viewOrder} onClose={() => setViewOrder(null)} title="Lab Order Details" size="lg">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Patient</p>
                <p className="font-semibold text-slate-800">{viewOrder.patientName}</p>
                <p className="text-sm text-slate-500">{viewOrder.patientNumber}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Requesting Doctor</p>
                <p className="font-semibold text-slate-800">{viewOrder.doctorName}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Tests Requested</p>
              <div className="space-y-1.5">
                {viewOrder.tests.map((t) => (
                  <div key={t.id} className="flex items-center gap-3 bg-purple-50 rounded-lg p-2.5">
                    <span className="font-semibold text-purple-700 text-sm">{t.testName}</span>
                    <span className="font-mono text-xs text-slate-400">{t.testCode}</span>
                    <StatusBadge status={t.urgency} />
                    <span className="text-xs text-slate-500">{t.specimen}</span>
                  </div>
                ))}
              </div>
            </div>

            {viewOrder.results && viewOrder.results.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Results</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50">
                      <tr>
                        {["Parameter", "Result", "Unit", "Reference Range", "Flag"].map((h) => (
                          <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-slate-500">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {viewOrder.results.map((r, i) => (
                        <tr key={i} className="border-b border-slate-100">
                          <td className="px-3 py-2 font-medium text-slate-700">{r.parameter}</td>
                          <td className={`px-3 py-2 font-semibold ${r.flag === "Critical" ? "text-red-700" : r.flag === "High" || r.flag === "Low" ? "text-orange-600" : "text-slate-700"}`}>{r.value}</td>
                          <td className="px-3 py-2 text-slate-500">{r.unit}</td>
                          <td className="px-3 py-2 text-slate-500 text-xs">{r.referenceRange}</td>
                          <td className="px-3 py-2"><StatusBadge status={r.flag ?? "Normal"} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {viewOrder.remarks && (
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Remarks</p>
                <p className="text-slate-700 bg-slate-50 rounded-lg p-3">{viewOrder.remarks}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 text-sm text-slate-600">
              <p><span className="font-medium">Status:</span> <StatusBadge status={viewOrder.status} /></p>
              {viewOrder.sampleCollectedBy && <p><span className="font-medium">Sample by:</span> {viewOrder.sampleCollectedBy}</p>}
              {viewOrder.processedBy && <p><span className="font-medium">Processed by:</span> {viewOrder.processedBy}</p>}
            </div>
          </div>
        </Modal>
      )}

      {/* Result Entry Modal */}
      <Modal isOpen={showResultModal} onClose={() => setShowResultModal(false)} title="Enter Lab Results" size="xl">
        <div className="space-y-4">
          <div className="bg-blue-50 rounded-lg p-3 text-sm text-blue-700">
            <Activity size={15} className="inline mr-1" />
            Enter results for each parameter below. Flag abnormal values appropriately.
          </div>

          {/* Common test parameters quick select */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Quick Parameters</p>
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(LAB_REFERENCE_RANGES).map((param) => (
                <button
                  key={param}
                  onClick={() => { setResultInput((prev) => ({ ...prev, parameter: param })); autofillRange(param); }}
                  className="text-xs bg-purple-50 hover:bg-purple-100 text-purple-700 px-2 py-1 rounded-lg transition-colors"
                >
                  {param}
                </button>
              ))}
            </div>
          </div>

          {/* Result input row */}
          <div className="grid grid-cols-2 gap-2">
            <input
              value={resultInput.parameter}
              onChange={(e) => { setResultInput({ ...resultInput, parameter: e.target.value }); autofillRange(e.target.value); }}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Parameter name *"
            />
            <input
              value={resultInput.value}
              onChange={(e) => setResultInput({ ...resultInput, value: e.target.value })}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Value *"
            />
            <input
              value={resultInput.unit}
              onChange={(e) => setResultInput({ ...resultInput, unit: e.target.value })}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Unit"
            />
            <input
              value={resultInput.referenceRange}
              onChange={(e) => setResultInput({ ...resultInput, referenceRange: e.target.value })}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Reference Range"
            />
            <select
              value={resultInput.flag}
              onChange={(e) => setResultInput({ ...resultInput, flag: e.target.value as LabTestResult["flag"] })}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="Normal">Normal</option>
              <option value="High">High</option>
              <option value="Low">Low</option>
              <option value="Critical">Critical</option>
            </select>
            <button
              onClick={addResult}
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center justify-center gap-2 text-sm font-medium"
            >
              <Plus size={15} /> Add Result
            </button>
          </div>

          {/* Results table */}
          {results.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-purple-50">
                  <tr>
                    {["Parameter", "Value", "Unit", "Ref Range", "Flag", ""].map((h) => (
                      <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-purple-700">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.map((r, i) => (
                    <tr key={i} className="border-b border-slate-100">
                      <td className="px-3 py-2 font-medium text-slate-700">{r.parameter}</td>
                      <td className={`px-3 py-2 font-semibold ${r.flag === "Critical" ? "text-red-700" : r.flag === "High" || r.flag === "Low" ? "text-orange-600" : "text-slate-700"}`}>{r.value}</td>
                      <td className="px-3 py-2 text-slate-500">{r.unit}</td>
                      <td className="px-3 py-2 text-slate-500 text-xs">{r.referenceRange}</td>
                      <td className="px-3 py-2"><StatusBadge status={r.flag ?? "Normal"} /></td>
                      <td className="px-3 py-2">
                        <button onClick={() => setResults((prev) => prev.filter((_, idx) => idx !== i))} className="text-red-400 hover:text-red-600 text-xs">Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Remarks / Interpretation</label>
            <textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              rows={2}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              placeholder="Clinical remarks or interpretation..."
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={submitResults}
              disabled={results.length === 0}
              className="flex-1 flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2.5 rounded-lg text-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <CheckCircle size={15} /> Submit Results
            </button>
            <button
              onClick={() => setShowResultModal(false)}
              className="flex-1 border border-slate-300 text-slate-700 font-medium py-2.5 rounded-lg text-sm hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
