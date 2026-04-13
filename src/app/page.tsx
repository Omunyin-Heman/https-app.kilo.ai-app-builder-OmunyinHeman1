"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Hospital, Eye, EyeOff, Lock, Mail, ArrowRight, Shield, Activity, Users, FlaskConical } from "lucide-react";

const DEMO_ACCOUNTS = [
  { role: "admin", label: "Admin", email: "admin@hmis.go.ke", href: "/admin", color: "bg-slate-700" },
  { role: "triage", label: "Triage Nurse", email: "triage@hmis.go.ke", href: "/triage", color: "bg-blue-600" },
  { role: "doctor", label: "Doctor", email: "doctor@hmis.go.ke", href: "/doctor", color: "bg-teal-600" },
  { role: "pharmacist", label: "Pharmacist", email: "pharmacy@hmis.go.ke", href: "/pharmacy", color: "bg-purple-600" },
  { role: "lab_technician", label: "Lab Technician", email: "lab@hmis.go.ke", href: "/lab", color: "bg-orange-600" },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@hmis.go.ke");
  const [password, setPassword] = useState("hmis2024");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      const account = DEMO_ACCOUNTS.find((a) => a.email === email);
      if (account && password === "hmis2024") {
        router.push(account.href);
      } else {
        setError("Invalid credentials. Use password: hmis2024");
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 text-white">
        <div className="flex items-center gap-3">
          <div className="bg-teal-500 rounded-xl p-2">
            <Hospital size={28} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">HMIS</h1>
            <p className="text-teal-300 text-sm">Health Management Information System</p>
          </div>
        </div>

        <div>
          <h2 className="text-4xl font-bold leading-tight mb-4">
            Integrated Healthcare <br />
            <span className="text-teal-400">Management Platform</span>
          </h2>
          <p className="text-slate-300 text-lg mb-10">
            Streamline patient care from triage to discharge — connecting every department for better outcomes.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Activity, label: "Real-time Triage", desc: "Priority-based patient queue" },
              { icon: Users, label: "Clinical Workflows", desc: "Seamless doctor consultations" },
              { icon: FlaskConical, label: "Laboratory", desc: "Integrated lab test management" },
              { icon: Shield, label: "Secure & Compliant", desc: "MOH HMIS guidelines" },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="bg-white/10 backdrop-blur rounded-xl p-4">
                <Icon size={20} className="text-teal-400 mb-2" />
                <p className="font-semibold text-sm">{label}</p>
                <p className="text-slate-400 text-xs mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-slate-500 text-sm">
          Ministry of Health &mdash; Kenya HMIS v2.0 &copy; {new Date().getFullYear()}
        </p>
      </div>

      {/* Right panel - Login form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="bg-teal-500 rounded-xl p-2">
              <Hospital size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">HMIS</h1>
              <p className="text-slate-500 text-xs">Health Management System</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mb-1">Welcome back</h2>
          <p className="text-slate-500 text-sm mb-8">Sign in to your HMIS account</p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email address</label>
              <div className="relative">
                <Mail size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-slate-800"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-slate-800"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2.5 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Sign In <ArrowRight size={17} /></>
              )}
            </button>
          </form>

          {/* Quick access */}
          <div className="mt-8">
            <p className="text-xs text-slate-500 text-center mb-3 font-medium uppercase tracking-wide">
              Quick Access (Demo)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.role}
                  onClick={() => { setEmail(acc.email); setPassword("hmis2024"); }}
                  className={`${acc.color} text-white rounded-lg px-3 py-2 text-xs font-medium text-left hover:opacity-90 transition-opacity`}
                >
                  {acc.label}
                  <span className="block opacity-70 font-normal truncate">{acc.email}</span>
                </button>
              ))}
            </div>
            <p className="text-center text-xs text-slate-400 mt-3">Password: <span className="font-mono font-semibold text-slate-600">hmis2024</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
