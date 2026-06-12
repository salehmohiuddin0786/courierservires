"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { api } from "../../lib/api";
import { getSession, saveSession } from "../../lib/session";

export default function CustomerRegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", address: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (getSession()?.user?.id) {
      router.replace("/");
    }
  }, [router]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const session = await api.register(form);
      saveSession(session);
      router.replace("/");
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative grid min-h-screen place-items-center bg-[#f4f7f1] px-4 py-8 text-[#273338] overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f4f7f1] via-[#f4f7f1] to-[#e8ede3]" />
      
      {/* Decorative floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#2B5748]/5 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#9CB080]/10 blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#2B5748]/[0.02] blur-3xl" />
        
        {/* Floating dots */}
        <div className="absolute top-20 left-10 w-2 h-2 bg-[#2B5748]/20 rounded-full animate-float" />
        <div className="absolute bottom-32 right-16 w-3 h-3 bg-[#9CB080]/30 rounded-full animate-float-delayed" />
        <div className="absolute top-1/3 right-24 w-1.5 h-1.5 bg-[#2B5748]/15 rounded-full animate-float-slower" />
      </div>

      <section className="relative w-full max-w-2xl rounded-2xl border border-[#2B5748]/10 bg-white/95 backdrop-blur-sm p-8 shadow-2xl transition-all duration-500 hover:shadow-[0_20px_50px_rgba(43,87,72,0.15)] animate-fade-in-up">
        {/* Animated gradient border */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#2B5748]/20 via-[#9CB080]/20 to-[#2B5748]/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />
        
        {/* Decorative top bar with animation */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-[#2B5748] via-[#9CB080] to-[#2B5748] rounded-full animate-pulse" />

        {/* Logo/Brand mark */}
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2B5748] to-[#9CB080] flex items-center justify-center shadow-lg transform transition-transform hover:scale-105 duration-300">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
        </div>

        {/* Badge with icon */}
        <div className="flex justify-center mb-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#9CB080]/15 px-3 py-1 text-xs font-semibold text-[#2B5748] backdrop-blur-sm">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            Join Our Community
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-center bg-gradient-to-r from-[#273338] to-[#2B5748] bg-clip-text text-transparent">
          Create Account
        </h1>
        <p className="mt-2 text-center text-sm text-[#273338]/60">
          Sign up to start shipping with us
        </p>

        <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
          {/* Name Field */}
          <div className="space-y-1.5 group sm:col-span-1">
            <label className="block text-sm font-semibold text-[#273338]/80 transition-all duration-200 group-focus-within:text-[#2B5748]">
              Full Name
            </label>
            <div className={`relative transition-all duration-200 ${focusedField === 'name' ? 'transform scale-[1.02]' : ''}`}>
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none transition-colors duration-200 group-focus-within:text-[#2B5748] text-[#273338]/40">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <input
                className="w-full rounded-xl border-2 border-[#2B5748]/20 bg-white pl-11 pr-4 py-3.5 text-sm outline-none transition-all duration-200 focus:border-[#2B5748] focus:shadow-lg focus:bg-white"
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                required
                type="text"
                value={form.name}
                placeholder="John Doe"
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="space-y-1.5 group sm:col-span-1">
            <label className="block text-sm font-semibold text-[#273338]/80 transition-all duration-200 group-focus-within:text-[#2B5748]">
              Email Address
            </label>
            <div className={`relative transition-all duration-200 ${focusedField === 'email' ? 'transform scale-[1.02]' : ''}`}>
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none transition-colors duration-200 group-focus-within:text-[#2B5748] text-[#273338]/40">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <input
                className="w-full rounded-xl border-2 border-[#2B5748]/20 bg-white pl-11 pr-4 py-3.5 text-sm outline-none transition-all duration-200 focus:border-[#2B5748] focus:shadow-lg focus:bg-white"
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                required
                type="email"
                value={form.email}
                placeholder="you@example.com"
              />
            </div>
          </div>

          {/* Phone Field */}
          <div className="space-y-1.5 group sm:col-span-1">
            <label className="block text-sm font-semibold text-[#273338]/80 transition-all duration-200 group-focus-within:text-[#2B5748]">
              Phone Number
            </label>
            <div className={`relative transition-all duration-200 ${focusedField === 'phone' ? 'transform scale-[1.02]' : ''}`}>
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none transition-colors duration-200 group-focus-within:text-[#2B5748] text-[#273338]/40">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <input
                className="w-full rounded-xl border-2 border-[#2B5748]/20 bg-white pl-11 pr-4 py-3.5 text-sm outline-none transition-all duration-200 focus:border-[#2B5748] focus:shadow-lg focus:bg-white"
                onFocus={() => setFocusedField('phone')}
                onBlur={() => setFocusedField(null)}
                onChange={(event) => setForm({ ...form, phone: event.target.value })}
                required
                type="tel"
                value={form.phone}
                placeholder="+1 234 567 8900"
              />
            </div>
          </div>

          {/* Password Field with Show/Hide */}
          <div className="space-y-1.5 group sm:col-span-1">
            <label className="block text-sm font-semibold text-[#273338]/80 transition-all duration-200 group-focus-within:text-[#2B5748]">
              Password
            </label>
            <div className={`relative transition-all duration-200 ${focusedField === 'password' ? 'transform scale-[1.02]' : ''}`}>
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none transition-colors duration-200 group-focus-within:text-[#2B5748] text-[#273338]/40">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <input
                className="w-full rounded-xl border-2 border-[#2B5748]/20 bg-white pl-11 pr-12 py-3.5 text-sm outline-none transition-all duration-200 focus:border-[#2B5748] focus:shadow-lg focus:bg-white"
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                required
                type={showPassword ? "text" : "password"}
                value={form.password}
                placeholder="Create a strong password"
              />
              
              {/* Password show/hide toggle button */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-[#273338]/40 hover:text-[#2B5748] transition-colors duration-200 focus:outline-none"
                tabIndex={-1}
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Address Field - Full Width */}
          <div className="space-y-1.5 group sm:col-span-2">
            <label className="block text-sm font-semibold text-[#273338]/80 transition-all duration-200 group-focus-within:text-[#2B5748]">
              Delivery Address
            </label>
            <div className={`relative transition-all duration-200 ${focusedField === 'address' ? 'transform scale-[1.02]' : ''}`}>
              <div className="absolute top-3 left-0 flex items-start pl-4 pointer-events-none transition-colors duration-200 group-focus-within:text-[#2B5748] text-[#273338]/40">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <textarea
                className="w-full rounded-xl border-2 border-[#2B5748]/20 bg-white pl-11 pr-4 py-3.5 text-sm outline-none transition-all duration-200 focus:border-[#2B5748] focus:shadow-lg focus:bg-white min-h-[100px]"
                onFocus={() => setFocusedField('address')}
                onBlur={() => setFocusedField(null)}
                onChange={(event) => setForm({ ...form, address: event.target.value })}
                value={form.address}
                placeholder="Street address, city, postal code, country"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl bg-red-50/90 p-3.5 text-sm font-medium text-red-700 backdrop-blur-sm border border-red-200 animate-shake sm:col-span-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          <button
            className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#2B5748] to-[#1f4036] px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98] sm:col-span-2"
            disabled={loading}
            type="submit"
          >
            {/* Button shine effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            
            <span className="relative z-10 flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Creating account...
                </>
              ) : (
                <>
                  Create Account
                  <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </span>
          </button>
        </form>

        <div className="mt-8 pt-5 text-center border-t border-[#2B5748]/10">
          <p className="text-sm text-[#273338]/60">
            Already have an account?{" "}
            <Link
              className="inline-flex items-center gap-1 font-semibold text-[#2B5748] transition-all duration-200 hover:text-[#273338] hover:gap-2 group"
              href="/login"
            >
              Sign in here
              <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </p>
        </div>

        {/* Trust badges */}
        <div className="mt-5 flex items-center justify-center gap-4 text-xs text-[#273338]/40">
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Secure Encryption
          </span>
          <span className="w-1 h-1 rounded-full bg-[#273338]/30" />
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Data Protected
          </span>
          <span className="w-1 h-1 rounded-full bg-[#273338]/30" />
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
            24/7 Support
          </span>
        </div>
      </section>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        
        @keyframes float-slower {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
        
        .animate-float-slower {
          animation: float-slower 10s ease-in-out infinite;
        }
        
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </main>
  );
}
