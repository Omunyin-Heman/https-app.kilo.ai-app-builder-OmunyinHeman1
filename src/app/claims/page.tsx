"use client";
// ============================================================
// Claims/Billing Module - Insurance billing and invoices
// ============================================================
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  FileText, CreditCard, Printer, Search, 
  CheckCircle, Clock, AlertCircle, DollarSign, Plus
} from "lucide-react";
import { 
  Invoice, InvoiceItem, InsuranceProvider
} from "@/lib/types";
import { MOCK_INVOICES, MOCK_INSURANCE_PROVIDERS, MOCK_PATIENTS } from "@/lib/store";

export default function ClaimsPage() {
  const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);
  const [showNewInvoice, setShowNewInvoice] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [newInvoice, setNewInvoice] = useState<{
    patientId: string;
    items: { description: string; quantity: number; unitPrice: number }[];
    insuranceProvider: string;
    paymentMethod: string;
  }>({
    patientId: "", items: [{ description: "", quantity: 1, unitPrice: 0 }], insuranceProvider: "", paymentMethod: ""
  });

  const pendingClaims = invoices.filter(i => i.status === "Insurance");
  const paidClaims = invoices.filter(i => i.status === "Paid");
  const totalPending = pendingClaims.reduce((sum, i) => sum + i.patientPay, 0);

  const handleCreateInvoice = () => {
    const patient = MOCK_PATIENTS.find(p => p.id === newInvoice.patientId);
    const items: InvoiceItem[] = newInvoice.items.map((item, idx) => ({
      id: `i${idx + 1}`,
      serviceCode: `SVC-${idx + 1}`,
      description: item.description,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      total: item.quantity * item.unitPrice
    }));
    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const insurance = MOCK_INSURANCE_PROVIDERS.find(ip => ip.id === newInvoice.insuranceProvider);
    const total = subtotal;
    const insuranceClaim = insurance ? (total * insurance.coverage) / 100 : 0;
    const patientPay = total - insuranceClaim;

    const invoice: Invoice = {
      id: `inv${Date.now()}`,
      invoiceNumber: `INV-2026-${String(invoices.length + 1).padStart(4, "0")}`,
      patientId: newInvoice.patientId,
      patientName: patient ? `${patient.firstName} ${patient.lastName}` : "",
      patientNumber: patient?.patientNumber || "",
      items,
      subtotal, discount: 0, tax: 0, total,
      insuranceProvider: insurance?.name,
      insuranceClaim,
      patientPay,
      status: insurance ? "Insurance" : "Pending",
      createdBy: "Claims Officer Peter Ndegwa",
      createdAt: new Date().toISOString()
    };

    setInvoices([...invoices, invoice]);
    setShowNewInvoice(false);
    setNewInvoice({
      patientId: "", items: [{ description: "", quantity: 1, unitPrice: 0 }], insuranceProvider: "", paymentMethod: ""
    });
  };

  const handlePrint = (invoice: Invoice) => {
    window.print();
  };

  return (
    <DashboardLayout title="Claims & Billing" currentUser={{ name: "Claims Officer Peter Ndegwa", role: "claims" }}>
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-violet-100 text-sm">Total Invoices</p>
                <p className="text-2xl font-bold">{invoices.length}</p>
              </div>
              <FileText className="w-8 h-8 text-violet-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-100 text-sm">Pending Claims</p>
                <p className="text-2xl font-bold">{pendingClaims.length}</p>
              </div>
              <Clock className="w-8 h-8 text-amber-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Paid</p>
                <p className="text-2xl font-bold">{paidClaims.length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-rose-100 text-sm">Pending Amount</p>
                <p className="text-2xl font-bold">KSh {totalPending.toLocaleString()}</p>
              </div>
              <DollarSign className="w-8 h-8 text-rose-200" />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setShowNewInvoice(true)}
            className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700"
          >
            <Plus className="w-4 h-4" /> New Invoice
          </button>
        </div>

        {/* New Invoice Modal */}
        {showNewInvoice && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold mb-4">Create Invoice</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Patient</label>
                  <select
                    value={newInvoice.patientId}
                    onChange={e => setNewInvoice({...newInvoice, patientId: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="">Select Patient</option>
                    {MOCK_PATIENTS.map(p => (
                      <option key={p.id} value={p.id}>{p.patientNumber} - {p.firstName} {p.lastName}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Insurance Provider</label>
                  <select
                    value={newInvoice.insuranceProvider}
                    onChange={e => setNewInvoice({...newInvoice, insuranceProvider: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="">Select Provider</option>
                    {MOCK_INSURANCE_PROVIDERS.map(ip => (
                      <option key={ip.id} value={ip.id}>{ip.name} ({ip.coverage}% cover)</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Services</label>
                  {newInvoice.items.map((item, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        placeholder="Service description"
                        value={item.description}
                        onChange={e => {
                          const items = [...newInvoice.items];
                          items[idx].description = e.target.value;
                          setNewInvoice({...newInvoice, items});
                        }}
                        className="flex-1 px-3 py-2 border rounded-lg"
                      />
                      <input
                        type="number"
                        placeholder="Qty"
                        value={item.quantity}
                        onChange={e => {
                          const items = [...newInvoice.items];
                          items[idx].quantity = Number(e.target.value);
                          setNewInvoice({...newInvoice, items});
                        }}
                        className="w-20 px-3 py-2 border rounded-lg"
                      />
                      <input
                        type="number"
                        placeholder="Price"
                        value={item.unitPrice}
                        onChange={e => {
                          const items = [...newInvoice.items];
                          items[idx].unitPrice = Number(e.target.value);
                          setNewInvoice({...newInvoice, items});
                        }}
                        className="w-24 px-3 py-2 border rounded-lg"
                      />
                      <button
                        onClick={() => {
                          const items = newInvoice.items.filter((_, i) => i !== idx);
                          setNewInvoice({...newInvoice, items});
                        }}
                        className="px-2 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        X
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => setNewInvoice({...newInvoice, items: [...newInvoice.items, { description: "", quantity: 1, unitPrice: 0 }]})}
                    className="text-sm text-violet-600 hover:underline"
                  >
                    + Add Service
                  </button>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleCreateInvoice}
                    className="flex-1 px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700"
                  >
                    Create Invoice
                  </button>
                  <button
                    onClick={() => setShowNewInvoice(false)}
                    className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Invoice List */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">Invoice #</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Patient</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Total</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Insurance</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Patient Pays</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {invoices.map(invoice => (
                  <tr key={invoice.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-mono">{invoice.invoiceNumber}</td>
                    <td className="px-4 py-3 text-sm">{invoice.patientName}</td>
                    <td className="px-4 py-3 text-sm font-medium">KSh {invoice.total.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm">
                      {invoice.insuranceProvider ? (
                        <span className="text-green-600">KSh {invoice.insuranceClaim?.toLocaleString()}</span>
                      ) : <span className="text-gray-400">-</span>}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium">KSh {invoice.patientPay.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        invoice.status === "Paid" ? "bg-green-100 text-green-700" :
                        invoice.status === "Insurance" ? "bg-amber-100 text-amber-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>
                        {invoice.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handlePrint(invoice)}
                        className="flex items-center gap-1 px-2 py-1 text-sm text-violet-600 hover:bg-violet-50 rounded"
                      >
                        <Printer className="w-4 h-4" /> Print
                      </button>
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