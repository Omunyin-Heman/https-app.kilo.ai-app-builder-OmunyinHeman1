"use client";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  color?: "teal" | "blue" | "red" | "orange" | "green" | "purple" | "yellow";
  trend?: { value: number; label: string };
  subtitle?: string;
}

const colorClasses = {
  teal: { bg: "bg-teal-50", icon: "bg-teal-100 text-teal-600", text: "text-teal-600" },
  blue: { bg: "bg-blue-50", icon: "bg-blue-100 text-blue-600", text: "text-blue-600" },
  red: { bg: "bg-red-50", icon: "bg-red-100 text-red-600", text: "text-red-600" },
  orange: { bg: "bg-orange-50", icon: "bg-orange-100 text-orange-600", text: "text-orange-600" },
  green: { bg: "bg-green-50", icon: "bg-green-100 text-green-600", text: "text-green-600" },
  purple: { bg: "bg-purple-50", icon: "bg-purple-100 text-purple-600", text: "text-purple-600" },
  yellow: { bg: "bg-yellow-50", icon: "bg-yellow-100 text-yellow-700", text: "text-yellow-700" },
};

export default function StatCard({ title, value, icon: Icon, color = "teal", subtitle }: StatCardProps) {
  const c = colorClasses[color];
  return (
    <div className={`rounded-xl p-5 ${c.bg} flex items-center gap-4`}>
      <div className={`rounded-xl p-3 ${c.icon}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium">{title}</p>
        <p className={`text-2xl font-bold ${c.text}`}>{value}</p>
        {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}
