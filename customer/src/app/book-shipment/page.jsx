"use client";

import Link from "next/link";
import { useState } from "react";
import CustomerPage from "../../components/CustomerPage";
import { api } from "../../lib/api";
import { getSession } from "../../lib/session";

const initialForm = {
  pickupAddress: "",
  deliveryAddress: "",
  parcelDescription: "",
  weight: "",
  price: "",
};

export default function BookShipmentPage() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const session = typeof window !== "undefined" ? getSession() : null;

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!session?.user?.id) {
      setError("Please login before booking a shipment.");
      return;
    }

    setLoading(true);

    try {
      const shipment = await api.createShipment({
        ...form,
        customerId: session.user.id,
        weight: form.weight || null,
        price: form.price || null,
      });
      setForm(initialForm);
      setMessage(`Shipment booked successfully! Tracking number: ${shipment.trackingNumber}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <CustomerPage
      active="/book-shipment"
      badge="Booking"
      title="Book Shipment"
      summary="Create a courier booking with pickup address, delivery address, parcel details, and price."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Form Section */}
        <section className="lg:col-span-2 group relative overflow-hidden rounded-2xl border border-[#2B5748]/10 bg-white/95 backdrop-blur-sm shadow-lg transition-all duration-300 hover:shadow-xl">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2B5748] via-[#9CB080] to-[#2B5748] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-gradient-to-br from-[#2B5748] to-[#9CB080] p-2.5 shadow-md">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-[#273338] to-[#2B5748] bg-clip-text text-transparent">
                    Shipment Details
                  </h2>
                  <p className="text-sm text-[#273338]/60 mt-0.5">Fill in the information below to book your shipment</p>
                </div>
              </div>
              
              {!session && (
                <Link 
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9CB080] to-[#8aa573] px-5 py-2.5 text-sm font-bold text-[#273338] transition-all hover:shadow-lg transform hover:scale-[1.02]" 
                  href="/login"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  Login First
                </Link>
              )}
            </div>

            <form className="mt-5 space-y-5" onSubmit={handleSubmit}>
              {/* Pickup Address */}
              <div className="space-y-1.5 group/field">
                <label className="block text-sm font-semibold text-[#273338]/80 transition-all duration-200 group-focus-within/field:text-[#2B5748]">
                  Pickup Address <span className="text-red-500">*</span>
                </label>
                <div className={`relative transition-all duration-200 ${focusedField === 'pickup' ? 'transform scale-[1.01]' : ''}`}>
                  <div className="absolute top-3 left-0 flex items-start pl-4 pointer-events-none transition-colors duration-200 text-[#273338]/40">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <textarea 
                    className="min-h-[100px] w-full rounded-xl border-2 border-[#2B5748]/20 bg-white pl-11 pr-4 py-3 text-sm outline-none transition-all duration-200 focus:border-[#2B5748] focus:shadow-lg focus:bg-white" 
                    onFocus={() => setFocusedField('pickup')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(event) => setForm({ ...form, pickupAddress: event.target.value })} 
                    required 
                    value={form.pickupAddress}
                    placeholder="Enter complete pickup address"
                  />
                </div>
              </div>

              {/* Delivery Address */}
              <div className="space-y-1.5 group/field">
                <label className="block text-sm font-semibold text-[#273338]/80 transition-all duration-200 group-focus-within/field:text-[#2B5748]">
                  Delivery Address <span className="text-red-500">*</span>
                </label>
                <div className={`relative transition-all duration-200 ${focusedField === 'delivery' ? 'transform scale-[1.01]' : ''}`}>
                  <div className="absolute top-3 left-0 flex items-start pl-4 pointer-events-none transition-colors duration-200 text-[#273338]/40">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <textarea 
                    className="min-h-[100px] w-full rounded-xl border-2 border-[#2B5748]/20 bg-white pl-11 pr-4 py-3 text-sm outline-none transition-all duration-200 focus:border-[#2B5748] focus:shadow-lg focus:bg-white" 
                    onFocus={() => setFocusedField('delivery')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(event) => setForm({ ...form, deliveryAddress: event.target.value })} 
                    required 
                    value={form.deliveryAddress}
                    placeholder="Enter complete delivery address"
                  />
                </div>
              </div>

              {/* Parcel Description */}
              <div className="space-y-1.5 group/field">
                <label className="block text-sm font-semibold text-[#273338]/80 transition-all duration-200 group-focus-within/field:text-[#2B5748]">
                  Parcel Description
                </label>
                <div className={`relative transition-all duration-200 ${focusedField === 'description' ? 'transform scale-[1.01]' : ''}`}>
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none transition-colors duration-200 text-[#273338]/40">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <input 
                    className="w-full rounded-xl border-2 border-[#2B5748]/20 bg-white pl-11 pr-4 py-3.5 text-sm outline-none transition-all duration-200 focus:border-[#2B5748] focus:shadow-lg focus:bg-white" 
                    onFocus={() => setFocusedField('description')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(event) => setForm({ ...form, parcelDescription: event.target.value })} 
                    value={form.parcelDescription}
                    placeholder="What are you shipping? (e.g., Documents, Electronics, Clothing)"
                  />
                </div>
              </div>

              {/* Weight and Price Grid */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5 group/field">
                  <label className="block text-sm font-semibold text-[#273338]/80 transition-all duration-200 group-focus-within/field:text-[#2B5748]">
                    Weight (kg)
                  </label>
                  <div className={`relative transition-all duration-200 ${focusedField === 'weight' ? 'transform scale-[1.01]' : ''}`}>
                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none transition-colors duration-200 text-[#273338]/40">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                      </svg>
                    </div>
                    <input 
                      className="w-full rounded-xl border-2 border-[#2B5748]/20 bg-white pl-11 pr-4 py-3.5 text-sm outline-none transition-all duration-200 focus:border-[#2B5748] focus:shadow-lg focus:bg-white" 
                      onFocus={() => setFocusedField('weight')}
                      onBlur={() => setFocusedField(null)}
                      min="0" 
                      onChange={(event) => setForm({ ...form, weight: event.target.value })} 
                      step="0.01" 
                      type="number" 
                      value={form.weight}
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 group/field">
                  <label className="block text-sm font-semibold text-[#273338]/80 transition-all duration-200 group-focus-within/field:text-[#2B5748]">
                    Price (Rs.)
                  </label>
                  <div className={`relative transition-all duration-200 ${focusedField === 'price' ? 'transform scale-[1.01]' : ''}`}>
                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none transition-colors duration-200 text-[#273338]/40">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <input 
                      className="w-full rounded-xl border-2 border-[#2B5748]/20 bg-white pl-11 pr-4 py-3.5 text-sm outline-none transition-all duration-200 focus:border-[#2B5748] focus:shadow-lg focus:bg-white" 
                      onFocus={() => setFocusedField('price')}
                      onBlur={() => setFocusedField(null)}
                      min="0" 
                      onChange={(event) => setForm({ ...form, price: event.target.value })} 
                      step="0.01" 
                      type="number" 
                      value={form.price}
                      placeholder="0.00"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button 
                className="group/btn relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#2B5748] to-[#1f4036] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98] mt-4" 
                disabled={loading || !session} 
                type="submit"
              >
                <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Booking Shipment...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Book Shipment Now
                      <svg className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </>
                  )}
                </span>
              </button>

              {/* Messages */}
              {message && (
                <div className="flex items-center gap-3 rounded-xl bg-green-50/90 p-4 text-sm font-medium text-green-800 backdrop-blur-sm border border-green-200 animate-slideDown">
                  <svg className="w-5 h-5 flex-shrink-0 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {message}
                </div>
              )}

              {error && (
                <div className="flex items-center gap-3 rounded-xl bg-red-50/90 p-4 text-sm font-medium text-red-700 backdrop-blur-sm border border-red-200 animate-shake">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {error}
                </div>
              )}
            </form>
          </div>
        </section>

        {/* Tips Sidebar */}
        <aside className="space-y-6">
          <div className="group relative overflow-hidden rounded-2xl border border-[#2B5748]/10 bg-white/95 backdrop-blur-sm p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2B5748] via-[#9CB080] to-[#2B5748] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-xl bg-gradient-to-br from-[#9CB080] to-[#8aa573] p-2">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[#273338]">Shipping Tips</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex gap-3 p-3 rounded-xl bg-[#f4f7f1] border border-[#2B5748]/10">
                <div className="w-6 h-6 rounded-full bg-[#2B5748]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-[#2B5748]">1</span>
                </div>
                <p className="text-sm text-[#273338]/80">Double-check addresses for accurate delivery</p>
              </div>
              
              <div className="flex gap-3 p-3 rounded-xl bg-[#f4f7f1] border border-[#2B5748]/10">
                <div className="w-6 h-6 rounded-full bg-[#2B5748]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-[#2B5748]">2</span>
                </div>
                <p className="text-sm text-[#273338]/80">Provide accurate weight for price calculation</p>
              </div>
              
              <div className="flex gap-3 p-3 rounded-xl bg-[#f4f7f1] border border-[#2B5748]/10">
                <div className="w-6 h-6 rounded-full bg-[#2B5748]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-[#2B5748]">3</span>
                </div>
                <p className="text-sm text-[#273338]/80">Describe contents clearly for customs clearance</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-[#2B5748] to-[#1f4036] p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-xl bg-white/20 p-2">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636L9.172 14.828M9.172 9.172l9.192 9.192M5.636 18.364l9.192-9.192" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white">Need Help?</h3>
            </div>
            <p className="text-sm text-white/80 mb-4">Having trouble booking a shipment? Our support team is here to help.</p>
            <Link 
              href="/support" 
              className="inline-flex items-center gap-2 rounded-xl bg-[#9CB080] px-4 py-2.5 text-sm font-semibold text-[#273338] transition-all hover:bg-[#8aa573] hover:shadow-lg w-full justify-center"
            >
              Contact Support
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </aside>
      </div>

      <style jsx global>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
        
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>
    </CustomerPage>
  );
}