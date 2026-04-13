"use client";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import StatusBadge from "@/components/StatusBadge";
import Modal from "@/components/Modal";
import { MOCK_DRUGS } from "@/lib/store";
import { Drug, DrugCategory, DrugFormulation, StockStatus } from "@/lib/types";
import {
  Plus, Edit2, Package, AlertTriangle, Search, Filter,
  TrendingDown, TrendingUp, Archive
} from "lucide-react";

const CATEGORIES: DrugCategory[] = [
  "Antibiotic", "Analgesic", "Antihypertensive", "Antidiabetic", "Antifungal",
  "Antiparasitic", "Antiretroviral", "Vaccine", "IV Fluid", "Surgical", "Other"
];
const FORMULATIONS: DrugFormulation[] = [
  "Tablet", "Capsule", "Syrup", "Injection", "Cream", "Ointment", "Drops", "Inhaler", "Suppository", "Patch"
];

const emptyForm = {
  code: "", genericName: "", brandName: "", category: "Other" as DrugCategory,
  formulation: "Tablet" as DrugFormulation, strength: "", unitOfMeasure: "",
  manufacturer: "", supplier: "", unitPrice: "", currentStock: "", reorderLevel: "",
  maximumStock: "", expiryDate: "", batchNumber: "", storageLocation: ""
};

export default function DrugsPage() {
  const [drugs, setDrugs] = useState<Drug[]>(MOCK_DRUGS);
  const [showModal, setShowModal] = useState(false);
  const [editDrug, setEditDrug] = useState<Drug | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<DrugCategory | "All">("All");
  const [filterStatus, setFilterStatus] = useState<StockStatus | "All">("All");
  const [showStockModal, setShowStockModal] = useState(false);
  const [stockDrug, setStockDrug] = useState<Drug | null>(null);
  const [stockQty, setStockQty] = useState("");
  const [stockAction, setStockAction] = useState<"add" | "remove">("add");

  const computeStatus = (current: number, reorder: number, expiry: string): StockStatus => {
    if (new Date(expiry) < new Date()) return "Expired";
    if (current === 0) return "Out of Stock";
    if (current <= reorder) return "Low Stock";
    return "In Stock";
  };

  const filtered = drugs.filter((d) => {
    const matchSearch =
      d.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (d.brandName?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
    const matchCat = filterCategory === "All" || d.category === filterCategory;
    const matchStatus = filterStatus === "All" || d.status === filterStatus;
    return matchSearch && matchCat && matchStatus;
  });

  const handleOpen = (drug?: Drug) => {
    if (drug) {
      setEditDrug(drug);
      setForm({
        code: drug.code, genericName: drug.genericName, brandName: drug.brandName ?? "",
        category: drug.category, formulation: drug.formulation, strength: drug.strength,
        unitOfMeasure: drug.unitOfMeasure, manufacturer: drug.manufacturer ?? "",
        supplier: drug.supplier ?? "", unitPrice: String(drug.unitPrice),
        currentStock: String(drug.currentStock), reorderLevel: String(drug.reorderLevel),
        maximumStock: String(drug.maximumStock), expiryDate: drug.expiryDate,
        batchNumber: drug.batchNumber, storageLocation: drug.storageLocation
      });
    } else {
      setEditDrug(null);
      setForm(emptyForm);
    }
    setShowModal(true);
  };

  const handleSave = () => {
    const current = parseInt(form.currentStock) || 0;
    const reorder = parseInt(form.reorderLevel) || 0;
    const status = computeStatus(current, reorder, form.expiryDate);

    if (editDrug) {
      setDrugs((prev) =>
        prev.map((d) => d.id === editDrug.id ? {
          ...d, ...form,
          unitPrice: parseFloat(form.unitPrice) || 0,
          currentStock: current,
          reorderLevel: reorder,
          maximumStock: parseInt(form.maximumStock) || 0,
          status, updatedAt: new Date().toISOString().split("T")[0]
        } : d)
      );
    } else {
      const newDrug: Drug = {
        id: `d${Date.now()}`,
        code: form.code, genericName: form.genericName, brandName: form.brandName || undefined,
        category: form.category, formulation: form.formulation, strength: form.strength,
        unitOfMeasure: form.unitOfMeasure, manufacturer: form.manufacturer || undefined,
        supplier: form.supplier || undefined,
        unitPrice: parseFloat(form.unitPrice) || 0,
        currentStock: current, reorderLevel: reorder,
        maximumStock: parseInt(form.maximumStock) || 0,
        expiryDate: form.expiryDate, batchNumber: form.batchNumber,
        storageLocation: form.storageLocation, status,
        addedBy: "Pharmacist Grace Mwangi",
        updatedAt: new Date().toISOString().split("T")[0]
      };
      setDrugs((prev) => [...prev, newDrug]);
    }
    setShowModal(false);
  };

  const openStockUpdate = (drug: Drug, action: "add" | "remove") => {
    setStockDrug(drug);
    setStockAction(action);
    setStockQty("");
    setShowStockModal(true);
  };

  const handleStockUpdate = () => {
    if (!stockDrug) return;
    const qty = parseInt(stockQty) || 0;
    setDrugs((prev) =>
      prev.map((d) => {
        if (d.id !== stockDrug.id) return d;
        const newStock = stockAction === "add" ? d.currentStock + qty : Math.max(0, d.currentStock - qty);
        return { ...d, currentStock: newStock, status: computeStatus(newStock, d.reorderLevel, d.expiryDate), updatedAt: new Date().toISOString().split("T")[0] };
      })
    );
    setShowStockModal(false);
  };

  return (
    <DashboardLayout
      title="Drug Management"
      subtitle="Drug formulary, stock levels, and inventory tracking"
      currentUser={{ name: "Pharmacist Grace Mwangi", role: "pharmacist" }}
      actions={
        <button
          onClick={() => handleOpen()}
          className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium px-4 py-2 rounded-lg"
        >
          <Plus size={16} /> Add Drug
        </button>
      }
    >
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Drugs", value: drugs.length, color: "bg-teal-50 text-teal-700", icon: Package },
          { label: "In Stock", value: drugs.filter((d) => d.status === "In Stock").length, color: "bg-green-50 text-green-700", icon: TrendingUp },
          { label: "Low Stock", value: drugs.filter((d) => d.status === "Low Stock").length, color: "bg-yellow-50 text-yellow-700", icon: AlertTriangle },
          { label: "Out of Stock", value: drugs.filter((d) => d.status === "Out of Stock").length, color: "bg-red-50 text-red-700", icon: TrendingDown },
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

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2">
          <Search size={14} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search drug..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent text-sm outline-none w-32"
          />
        </div>
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2">
          <Filter size={14} className="text-slate-400" />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value as DrugCategory | "All")}
            className="bg-transparent text-sm outline-none"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex gap-1">
          {(["All", "In Stock", "Low Stock", "Out of Stock", "Expired"] as const).map((s) => (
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

      {/* Drug Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-100 flex items-center gap-2">
          <Archive size={16} className="text-teal-500" />
          <h2 className="font-semibold text-slate-800">Drug Formulary ({filtered.length} entries)</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                {["Code", "Generic Name", "Brand", "Category", "Formulation", "Stock", "Unit Price", "Expiry", "Location", "Status", "Actions"].map((h) => (
                  <th key={h} className="text-left px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((drug) => (
                <tr key={drug.id} className={`hover:bg-slate-50 transition-colors ${drug.status === "Out of Stock" ? "bg-red-50/30" : drug.status === "Low Stock" ? "bg-yellow-50/30" : ""}`}>
                  <td className="px-3 py-3 font-mono text-xs text-teal-700 font-semibold whitespace-nowrap">{drug.code}</td>
                  <td className="px-3 py-3 font-medium text-slate-700 whitespace-nowrap">{drug.genericName}</td>
                  <td className="px-3 py-3 text-slate-500">{drug.brandName ?? "—"}</td>
                  <td className="px-3 py-3 text-slate-600 whitespace-nowrap">{drug.category}</td>
                  <td className="px-3 py-3 text-slate-600">{drug.formulation}</td>
                  <td className="px-3 py-3">
                    <span className={`font-semibold ${drug.currentStock === 0 ? "text-red-600" : drug.currentStock <= drug.reorderLevel ? "text-yellow-600" : "text-green-600"}`}>
                      {drug.currentStock}
                    </span>
                    <span className="text-slate-400 text-xs"> / {drug.maximumStock}</span>
                  </td>
                  <td className="px-3 py-3 text-slate-600">KES {drug.unitPrice}</td>
                  <td className="px-3 py-3 text-slate-600 whitespace-nowrap">
                    <span className={new Date(drug.expiryDate) < new Date() ? "text-red-600 font-semibold" : ""}>{drug.expiryDate}</span>
                  </td>
                  <td className="px-3 py-3 text-slate-500 text-xs">{drug.storageLocation}</td>
                  <td className="px-3 py-3"><StatusBadge status={drug.status} /></td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpen(drug)}
                        className="p-1.5 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg"
                        title="Edit"
                      >
                        <Edit2 size={13} />
                      </button>
                      <button
                        onClick={() => openStockUpdate(drug, "add")}
                        className="text-xs px-1.5 py-1 bg-green-50 text-green-700 hover:bg-green-100 rounded-lg font-medium"
                        title="Add stock"
                      >
                        +
                      </button>
                      <button
                        onClick={() => openStockUpdate(drug, "remove")}
                        className="text-xs px-1.5 py-1 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg font-medium"
                        title="Remove stock"
                      >
                        -
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Drug Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editDrug ? "Edit Drug" : "Add New Drug"} size="xl">
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Drug Code *", key: "code", placeholder: "e.g. AMX-500" },
            { label: "Generic Name *", key: "genericName", placeholder: "e.g. Amoxicillin" },
            { label: "Brand Name", key: "brandName", placeholder: "e.g. Amoxil" },
            { label: "Strength *", key: "strength", placeholder: "e.g. 500mg" },
            { label: "Unit of Measure", key: "unitOfMeasure", placeholder: "e.g. Tablet" },
            { label: "Manufacturer", key: "manufacturer", placeholder: "e.g. GSK" },
            { label: "Supplier", key: "supplier", placeholder: "e.g. KEMSA" },
            { label: "Unit Price (KES)", key: "unitPrice", placeholder: "e.g. 20" },
            { label: "Current Stock", key: "currentStock", placeholder: "e.g. 300" },
            { label: "Reorder Level", key: "reorderLevel", placeholder: "e.g. 50" },
            { label: "Maximum Stock", key: "maximumStock", placeholder: "e.g. 600" },
            { label: "Batch Number", key: "batchNumber", placeholder: "e.g. B2024-001" },
            { label: "Storage Location", key: "storageLocation", placeholder: "e.g. Shelf B1" },
          ].map(({ label, key, placeholder }) => (
            <div key={key}>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{label}</label>
              <input
                value={form[key as keyof typeof form]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder={placeholder}
              />
            </div>
          ))}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as DrugCategory })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Formulation</label>
            <select value={form.formulation} onChange={(e) => setForm({ ...form, formulation: e.target.value as DrugFormulation })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
              {FORMULATIONS.map((f) => <option key={f}>{f}</option>)}
            </select>
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Expiry Date</label>
            <input type="date" value={form.expiryDate} onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={handleSave}
            className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2.5 rounded-lg text-sm">
            {editDrug ? "Update Drug" : "Add Drug"}
          </button>
          <button onClick={() => setShowModal(false)}
            className="flex-1 border border-slate-300 text-slate-700 font-medium py-2.5 rounded-lg text-sm hover:bg-slate-50">
            Cancel
          </button>
        </div>
      </Modal>

      {/* Stock Update Modal */}
      {stockDrug && (
        <Modal isOpen={showStockModal} onClose={() => setShowStockModal(false)} title={`${stockAction === "add" ? "Add" : "Remove"} Stock`} size="sm">
          <div className="space-y-4">
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="font-semibold text-slate-800">{stockDrug.genericName}</p>
              <p className="text-sm text-slate-500">{stockDrug.strength} &mdash; {stockDrug.formulation}</p>
              <p className="text-sm font-medium text-slate-700 mt-1">Current stock: <span className="text-teal-600">{stockDrug.currentStock} {stockDrug.unitOfMeasure}s</span></p>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                Quantity to {stockAction === "add" ? "Add" : "Remove"}
              </label>
              <input
                type="number"
                min="1"
                value={stockQty}
                onChange={(e) => setStockQty(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Enter quantity"
              />
            </div>
            <div className="flex gap-3">
              <button onClick={handleStockUpdate}
                className={`flex-1 text-white font-medium py-2 rounded-lg text-sm ${stockAction === "add" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"}`}>
                {stockAction === "add" ? "Add Stock" : "Remove Stock"}
              </button>
              <button onClick={() => setShowStockModal(false)}
                className="flex-1 border border-slate-300 text-slate-700 font-medium py-2 rounded-lg text-sm hover:bg-slate-50">
                Cancel
              </button>
            </div>
          </div>
        </Modal>
      )}
    </DashboardLayout>
  );
}
