"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { customerMenuItems } from "./customerMenu";
import { clearSession } from "../lib/session";

export default function Header({ active = "/" }) {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter out login and register
  const filteredMenuItems = customerMenuItems.filter(
    ([label]) => !["Login", "Register", "Sign In", "Sign Up", "Logout"].includes(label)
  );

  const handleLogout = () => {
    clearSession();
    setIsDropdownOpen(false);
    router.replace("/login");
  };

  // Group menu items by category (optional - you can customize this)
  const menuCategories = {
    "Shipments": ["Dashboard", "Book Shipment", "Track Parcel", "My Shipments"],
    "Account": ["Profile", "Addresses", "Payment Methods"],
    "Support": ["Support Tickets", "FAQ", "Contact Us"]
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-500 ${
        isScrolled 
          ? "bg-[#273338]/98 shadow-2xl shadow-black/20 backdrop-blur-xl" 
          : "bg-[#273338]/90 shadow-xl shadow-black/10 backdrop-blur-md"
      }`}>
        {/* Animated gradient borders */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#9CB080] to-transparent animate-pulse" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#9CB080]/40 to-transparent" />
        
        {/* Background glow effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#9CB080]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        <div className="relative mx-auto max-w-7xl px-5 py-4 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <Link 
              className="flex items-center gap-3 group transition-all duration-500 hover:scale-105" 
              href="/"
            >
              <div className="relative">
                {/* Animated ring */}
                <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-[#9CB080] to-[#8aa573] opacity-0 group-hover:opacity-100 blur-md transition-all duration-500 group-hover:blur-lg" />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#9CB080]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#9CB080] to-[#8aa573] text-xl font-black text-[#273338] shadow-lg shadow-[#9CB080]/30 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-[#9CB080]/50">
                  DC
                </span>
              </div>
              <div className="hidden sm:block">
                <span className="block text-base font-bold leading-tight text-white group-hover:text-[#9CB080] transition-colors duration-300">
                  Digital Crowd Tech
                </span>
                <span className="block text-xs font-semibold uppercase text-[#9CB080] tracking-wider group-hover:tracking-widest transition-all duration-300">
                  Courier Customer Portal
                </span>
              </div>
            </Link>

            {/* Centered Dropdown Menu Button - Desktop */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="group relative px-6 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#9CB080]/60 transition-all duration-300 hover:bg-white/10"
              >
                <span className="flex items-center gap-2 text-white font-semibold">
                  <svg className="w-5 h-5 text-[#9CB080]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  Menu
                  <svg className={`w-4 h-4 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="lg:hidden relative w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-[#9CB080]/60 transition-all duration-300 hover:bg-white/10 group"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-5 h-4 flex flex-col justify-between">
                  <span className={`w-full h-0.5 bg-white rounded-full transition-all duration-300 origin-left ${
                    isDropdownOpen ? 'rotate-45 translate-x-0.5 -translate-y-0.5' : ''
                  }`} />
                  <span className={`w-full h-0.5 bg-white rounded-full transition-all duration-300 ${
                    isDropdownOpen ? 'opacity-0' : ''
                  }`} />
                  <span className={`w-full h-0.5 bg-white rounded-full transition-all duration-300 origin-left ${
                    isDropdownOpen ? '-rotate-45 translate-x-0.5 translate-y-0.5' : ''
                  }`} />
                </div>
              </div>
            </button>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:border-red-300/50 hover:bg-red-500/20 lg:inline-flex"
              type="button"
            >
              <svg className="h-4 w-4 text-[#9CB080]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H9m4 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        </div>

        {/* Mega Dropdown Menu */}
        <div className={`
          absolute top-full left-0 right-0 transition-all duration-500 overflow-hidden
          ${isDropdownOpen ? 'max-h-[600px] opacity-100 visible' : 'max-h-0 opacity-0 invisible'}
        `}>
          <div className="bg-[#273338]/98 backdrop-blur-xl border-t border-[#9CB080]/20 shadow-2xl">
            <div className="max-w-7xl mx-auto px-5 py-8 lg:px-8">
              <div className="grid gap-8 md:grid-cols-3">
                {/* Shipments Column */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-[#9CB080]/30">
                    <div className="p-1.5 rounded-lg bg-[#9CB080]/20">
                      <svg className="w-5 h-5 text-[#9CB080]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-white">Shipments</h3>
                  </div>
                  <div className="space-y-2">
                    {filteredMenuItems.filter(([label]) => 
                      ["Dashboard", "Book Shipment", "Track Parcel", "My Shipments", "Shipments"].includes(label)
                    ).map(([label, href]) => (
                      <Link
                        key={label}
                        href={href}
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#dfe8dc] hover:text-white hover:bg-white/10 transition-all duration-200 group"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9CB080] opacity-0 group-hover:opacity-100 transition-opacity" />
                        {label}
                        <svg className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Account Column */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-[#9CB080]/30">
                    <div className="p-1.5 rounded-lg bg-[#9CB080]/20">
                      <svg className="w-5 h-5 text-[#9CB080]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-white">Account</h3>
                  </div>
                  <div className="space-y-2">
                    {filteredMenuItems.filter(([label]) => 
                      ["Profile", "Addresses", "Payment Methods", "Settings"].includes(label)
                    ).map(([label, href]) => (
                      <Link
                        key={label}
                        href={href}
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#dfe8dc] hover:text-white hover:bg-white/10 transition-all duration-200 group"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9CB080] opacity-0 group-hover:opacity-100 transition-opacity" />
                        {label}
                        <svg className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Support Column */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-[#9CB080]/30">
                    <div className="p-1.5 rounded-lg bg-[#9CB080]/20">
                      <svg className="w-5 h-5 text-[#9CB080]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636L9.172 14.828M9.172 9.172l9.192 9.192M5.636 18.364l9.192-9.192" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-white">Support</h3>
                  </div>
                  <div className="space-y-2">
                    {filteredMenuItems.filter(([label]) => 
                      ["Support Tickets", "FAQ", "Contact Us", "Help"].includes(label)
                    ).map(([label, href]) => (
                      <Link
                        key={label}
                        href={href}
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#dfe8dc] hover:text-white hover:bg-white/10 transition-all duration-200 group"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9CB080] opacity-0 group-hover:opacity-100 transition-opacity" />
                        {label}
                        <svg className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Stats Bar in Dropdown */}
              <div className="mt-8 pt-6 border-t border-[#9CB080]/20">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#9CB080] animate-pulse" />
                      <span className="text-xs text-white/70">12 Active Shipments</span>
                    </div>
                    <div className="w-px h-4 bg-white/20" />
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-[#9CB080]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-xs text-white/70">Support Available 24/7</span>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-300/20 bg-red-500/10 px-4 py-2 text-xs font-semibold text-white transition hover:border-red-300/50 hover:bg-red-500/20"
                    type="button"
                  >
                    <svg className="h-4 w-4 text-red-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H9m4 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer */}
      <div className="h-[73px] lg:h-[81px]" />

      {/* Overlay */}
      {isDropdownOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm animate-fadeIn lg:block hidden"
          onClick={() => setIsDropdownOpen(false)}
        />
      )}

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 0.4;
          }
          50% {
            opacity: 1;
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </>
  );
}
