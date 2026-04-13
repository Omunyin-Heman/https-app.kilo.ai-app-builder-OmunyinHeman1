"use client";
// ============================================================
// Store Module - Inventory management
// ============================================================
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  Package, AlertTriangle, Search, Plus, Minus, 
  Calculator, Clock, CheckCircle
} from "lucide-react";
import { 
  StoreItem
} from "@/lib/types";
import { MOCK_STORE_ITEMS } from "@/lib/store";

export default function StorePage() {
  const [items, setItems] = useState<StoreItem[]>(MOCK_STORE_ITEMS);
  const [searchTerm, setSearchTerm] = useState("");
  const [showStockUpdate, setShowStockUpdate] = useState<{itemId: string; quantity: number; type: "add" | "remove"} | null>(null);

  const filteredItems = items.filter(i => 
    i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const lowStockItems = items.filter(i => i.status === "Low Stock" || i.status === "Out of Stock");
  const totalValue = items.reduce((sum, i) => sum + (i.currentStock * i.unitPrice), 0);

  const handleStockUpdate = (itemId: string, type: "add" | "remove", qty: number) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;
    
    const newStock = type === "add" ? item.currentStock + qty : Math.max(0, item.currentStock - qty);
    const newStatus = newStock === 0 ? "Out of Stock" : newStock <= item.minStock ? "Low Stock" : "In Stock";
    
    setItems(items.map(i => i.id === itemId ? { ...i, currentStock: newStock, status: newStatus } : i));
    setShowStockUpdate(null);
  };

  return (
    <DashboardLayout title="Store / Inventory" currentUser={{ name: "Store Keeper Francis Muiru", role: "store" }}>
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-100 text-sm">Total Items</p>
                <p className="text-2xl font-bold">{items.length}</p>
              </div>
              <Package className="w-8 h-8 text-amber-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm">Low/Out of Stock</p>
                <p className="text-2xl font-bold">{lowStockItems.length}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">In Stock</p>
                <p className="text-2xl font-bold">{items.filter(i => i.status === "In Stock").length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-200" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-violet-100 text-sm">Total Value</p>
                <p className="text-2xl font-bold">KSh {totalValue.toLocaleString()}</p>
              </div>
              <Calculator className="w-8 h-8 text-violet-200" />
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search store items..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg"
          />
        </div>

        {/* Items List */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">Code</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Item Name</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Category</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">In Stock</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Min Stock</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Unit Price</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredItems.map(item => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-mono">{item.code}</td>
                    <td className="px-4 py-3 text-sm font-medium">{item.name}</td>
                    <td className="px-4 py-3 text-sm">{item.category}</td>
                    <td className="px-4 py-3 text-sm">{item.currentStock} {item.unit}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{item.minStock}</td>
                    <td className="px-4 py-3 text-sm">KSh {item.unitPrice}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        item.status === "In Stock" ? "bg-green-100 text-green-700" :
                        item.status === "Low Stock" ? "bg-amber-100 text-amber-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setShowStockUpdate({itemId: item.id, quantity: 1, type: "add"})}
                          className="p-1 text-green-600 hover:bg-green-50 rounded"
                          title="Add Stock"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setShowStockUpdate({itemId: item.id, quantity: 1, type: "remove"})}
                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                          title="Remove Stock"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stock Update Modal */}
        {showStockUpdate && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-80">
              <h3 className="text-lg font-bold mb-4">Update Stock</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={showStockUpdate.quantity}
                    onChange={e => setShowStockUpdate({...showStockUpdate, quantity: Number(e.target.value)})}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleStockUpdate(showStockUpdate.itemId, showStockUpdate.type, showStockUpdate.quantity)}
                    className="flex-1 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => setShowStockUpdate(null)}
                    className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}