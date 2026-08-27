"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, Phone, KeyRound } from "lucide-react";

export default function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register" | "otp">("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [otpStep, setOtpStep] = useState<"request" | "verify">("request");
  const [otpCode, setOtpCode] = useState("");
  const [demoCode, setDemoCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  async function requestOtp(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/otp/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: form.phone }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not send OTP.");
        return;
      }
      setDemoCode(data.demoCode);
      setOtpStep("verify");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: form.phone, code: otpCode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid OTP.");
        return;
      }
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-forest/10 bg-white p-8">
      <h1 className="font-serif-display text-2xl text-forest text-center">
        {mode === "login" ? "Welcome Back" : mode === "register" ? "Create Your Account" : "Login with OTP"}
      </h1>
      <p className="mt-1 text-center text-sm text-charcoal/60">
        {mode === "otp" ? "We'll send a 6-digit code to your mobile number" : "Access your orders, wishlist & pet profiles"}
      </p>

      <div className="mt-5 flex rounded-full bg-cream p-1">
        {(["login", "register", "otp"] as const).map((m) => (
          <button
            key={m}
            onClick={() => {
              setMode(m);
              setError("");
              setOtpStep("request");
            }}
            className={`flex-1 rounded-full py-2 text-xs font-semibold capitalize transition-colors ${
              mode === m ? "bg-forest text-white" : "text-charcoal/60"
            }`}
          >
            {m === "otp" ? "OTP Login" : m}
          </button>
        ))}
      </div>

      {mode !== "otp" ? (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
          {mode === "register" && (
            <div className="relative">
              <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" />
              <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-full border border-forest/15 py-2.5 pl-11 pr-4 text-sm outline-none" />
            </div>
          )}
          <div className="relative">
            <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" />
            <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-full border border-forest/15 py-2.5 pl-11 pr-4 text-sm outline-none" />
          </div>
          <div className="relative">
            <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" />
            <input required type="password" minLength={6} placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full rounded-full border border-forest/15 py-2.5 pl-11 pr-4 text-sm outline-none" />
          </div>
          {error && <p className="text-xs text-red-500">{error}</p>}
          <button disabled={loading} className="btn-pop mt-1 rounded-full bg-orange py-3 text-sm font-semibold text-white disabled:opacity-60">
            {loading ? "Please wait..." : mode === "login" ? "Login" : "Create Account"}
          </button>
        </form>
      ) : otpStep === "request" ? (
        <form onSubmit={requestOtp} className="mt-6 flex flex-col gap-3">
          <div className="relative">
            <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" />
            <input required placeholder="10-digit mobile number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} className="w-full rounded-full border border-forest/15 py-2.5 pl-11 pr-4 text-sm outline-none" />
          </div>
          {error && <p className="text-xs text-red-500">{error}</p>}
          <button disabled={loading} className="btn-pop rounded-full bg-orange py-3 text-sm font-semibold text-white disabled:opacity-60">
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </form>
      ) : (
        <form onSubmit={verifyOtp} className="mt-6 flex flex-col gap-3">
          <p className="text-xs text-center text-charcoal/50">
            Demo mode — no SMS gateway configured. Your OTP is <strong className="text-forest">{demoCode}</strong>
          </p>
          <div className="relative">
            <KeyRound size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" />
            <input required placeholder="6-digit OTP" value={otpCode} onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6))} className="w-full rounded-full border border-forest/15 py-2.5 pl-11 pr-4 text-sm outline-none tracking-widest" />
          </div>
          {error && <p className="text-xs text-red-500">{error}</p>}
          <button disabled={loading} className="btn-pop rounded-full bg-orange py-3 text-sm font-semibold text-white disabled:opacity-60">
            {loading ? "Verifying..." : "Verify & Login"}
          </button>
        </form>
      )}
    </div>
  );
}
