"use client";

interface StatusBadgeProps {
  status: string;
  size?: "sm" | "md";
}

const colorMap: Record<string, string> = {
  // Triage Priority
  Immediate: "bg-red-100 text-red-800 border border-red-300",
  Urgent: "bg-orange-100 text-orange-800 border border-orange-300",
  "Less Urgent": "bg-yellow-100 text-yellow-800 border border-yellow-300",
  "Non-Urgent": "bg-green-100 text-green-800 border border-green-300",
  // Triage Status / General
  Waiting: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  "In Progress": "bg-blue-100 text-blue-800 border border-blue-300",
  Seen: "bg-green-100 text-green-800 border border-green-300",
  Transferred: "bg-purple-100 text-purple-800 border border-purple-300",
  // Consultation
  Pending: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  Completed: "bg-green-100 text-green-800 border border-green-300",
  Referred: "bg-purple-100 text-purple-800 border border-purple-300",
  Cancelled: "bg-gray-100 text-gray-600 border border-gray-300",
  // Pharmacy
  Dispensed: "bg-green-100 text-green-800 border border-green-300",
  Partial: "bg-orange-100 text-orange-800 border border-orange-300",
  "On Hold": "bg-gray-100 text-gray-600 border border-gray-300",
  // Lab
  "Sample Collected": "bg-blue-100 text-blue-800 border border-blue-300",
  Processing: "bg-indigo-100 text-indigo-800 border border-indigo-300",
  Rejected: "bg-red-100 text-red-800 border border-red-300",
  // Stock
  "In Stock": "bg-green-100 text-green-800 border border-green-300",
  "Low Stock": "bg-yellow-100 text-yellow-800 border border-yellow-300",
  "Out of Stock": "bg-red-100 text-red-800 border border-red-300",
  Expired: "bg-gray-100 text-gray-600 border border-gray-300",
  // Requisition
  Draft: "bg-gray-100 text-gray-600 border border-gray-300",
  Submitted: "bg-blue-100 text-blue-800 border border-blue-300",
  Approved: "bg-green-100 text-green-800 border border-green-300",
  Issued: "bg-teal-100 text-teal-800 border border-teal-300",
  Received: "bg-emerald-100 text-emerald-800 border border-emerald-300",
  // User
  Active: "bg-green-100 text-green-800 border border-green-300",
  Inactive: "bg-gray-100 text-gray-600 border border-gray-300",
  // Result Flags
  Normal: "bg-green-100 text-green-800 border border-green-300",
  High: "bg-red-100 text-red-800 border border-red-300",
  Low: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  Critical: "bg-red-200 text-red-900 border border-red-400",
};

export default function StatusBadge({ status, size = "sm" }: StatusBadgeProps) {
  const colorClass = colorMap[status] ?? "bg-gray-100 text-gray-600 border border-gray-300";
  const sizeClass = size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-3 py-1";
  return (
    <span className={`inline-flex items-center rounded-full font-medium ${sizeClass} ${colorClass}`}>
      {status}
    </span>
  );
}
