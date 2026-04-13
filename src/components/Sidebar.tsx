"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, ClipboardList, Stethoscope,
  FlaskConical, Pill, Package, ShoppingCart,
  LogOut, Hospital, ChevronRight
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: <LayoutDashboard size={18} /> },
  { label: "Triage", href: "/triage", icon: <ClipboardList size={18} /> },
  { label: "Doctors", href: "/doctor", icon: <Stethoscope size={18} /> },
  { label: "Laboratory", href: "/lab", icon: <FlaskConical size={18} /> },
  { label: "Pharmacy", href: "/pharmacy", icon: <Pill size={18} /> },
  { label: "Drugs", href: "/drugs", icon: <Package size={18} /> },
  { label: "Requisitions", href: "/requisitions", icon: <ShoppingCart size={18} /> },
  { label: "Users", href: "/admin/users", icon: <Users size={18} /> },
];

interface SidebarProps {
  currentUser?: { name: string; role: string };
}

export default function Sidebar({ currentUser }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-slate-900 text-white flex flex-col z-50 shadow-xl">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-700">
        <div className="bg-teal-500 rounded-lg p-1.5">
          <Hospital size={20} className="text-white" />
        </div>
        <div>
          <p className="font-bold text-base leading-tight">HMIS</p>
          <p className="text-slate-400 text-xs">Health Management System</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <div className="px-3 mb-2">
          <p className="text-slate-500 text-xs uppercase tracking-wider px-3 mb-2">Navigation</p>
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-all group ${
                  isActive
                    ? "bg-teal-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <span className={isActive ? "text-white" : "text-slate-400 group-hover:text-white"}>
                  {item.icon}
                </span>
                <span className="text-sm font-medium">{item.label}</span>
                {isActive && <ChevronRight size={14} className="ml-auto" />}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* User info */}
      {currentUser && (
        <div className="border-t border-slate-700 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold text-sm">
              {currentUser.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{currentUser.name}</p>
              <p className="text-xs text-slate-400 capitalize">{currentUser.role.replace("_", " ")}</p>
            </div>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 text-slate-400 hover:text-red-400 text-sm transition-colors px-1"
          >
            <LogOut size={15} />
            <span>Sign out</span>
          </Link>
        </div>
      )}
    </aside>
  );
}
