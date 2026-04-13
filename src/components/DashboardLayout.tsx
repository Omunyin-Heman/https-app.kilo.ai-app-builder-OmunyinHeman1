"use client";
import Sidebar from "./Sidebar";
import { Bell, Search } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  currentUser?: { name: string; role: string };
  actions?: React.ReactNode;
}

export default function DashboardLayout({
  children, title, subtitle, currentUser, actions
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar currentUser={currentUser} />
      <div className="ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
          <div>
            <h1 className="text-xl font-bold text-slate-800">{title}</h1>
            {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-3">
            {actions}
            <button className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-2">
              <Search size={16} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent text-sm text-slate-600 placeholder-slate-400 outline-none w-40"
              />
            </div>
          </div>
        </header>
        {/* Page content */}
        <main className="flex-1 p-6">
          {children}
        </main>
        <footer className="text-center text-xs text-slate-400 py-4 border-t border-slate-100">
          HMIS &mdash; Health Management Information System &copy; {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}
