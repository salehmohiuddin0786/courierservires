"use client";

import { useState } from "react";
import CustomerPage from "../../components/CustomerPage";
import { api } from "../../lib/api";

export default function TrackParcelPage() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [shipment, setShipment] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setShipment(null);
    setLoading(true);

    try {
      const data = await api.trackShipment(trackingNumber);
      setShipment(data);
    } catch (err) {
      setError(err.message || "Shipment not found. Please check the tracking number.");
    } finally {
      setLoading(false);
    }
  }

  const getStatusInfo = (status) => {
    const statusMap = {
      pending: { label: "Pending", color: "text-orange-600 bg-orange-50 border-orange-200", icon: "clock", step: 1 },
      assigned: { label: "Assigned", color: "text-blue-600 bg-blue-50 border-blue-200", icon: "user", step: 2 },
      picked_up: { label: "Picked Up", color: "text-purple-600 bg-purple-50 border-purple-200", icon: "package", step: 3 },
      in_transit: { label: "In Transit", color: "text-indigo-600 bg-indigo-50 border-indigo-200", icon: "truck", step: 4 },
      delivered: { label: "Delivered", color: "text-green-600 bg-green-50 border-green-200", icon: "check", step: 5 },
    };
    return statusMap[status] || { label: status, color: "text-gray-600 bg-gray-50 border-gray-200", icon: "help", step: 0 };
  };

  const steps = [
    { key: "pending", label: "Order Placed", icon: "clipboard" },
    { key: "assigned", label: "Assigned", icon: "user-check" },
    { key: "picked_up", label: "Picked Up", icon: "package" },
    { key: "in_transit", label: "In Transit", icon: "truck" },
    { key: "delivered", label: "Delivered", icon: "gift" },
  ];

  const currentStep = shipment ? getStatusInfo(shipment.status).step : 0;

  return (
    <CustomerPage
      active="/track-parcel"
      badge="Tracking"
      title="Track Your Parcel"
      summary="Enter your tracking number to get real-time updates on your shipment status, location, and estimated delivery time."
    >
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        {/* Main Tracking Section */}
        <section className="group relative overflow-hidden rounded-2xl border border-[#2B5748]/10 bg-white/95 backdrop-blur-sm p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
          {/* Decorative top bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2B5748] via-[#9CB080] to-[#2B5748] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-xl bg-gradient-to-br from-[#2B5748] to-[#9CB080] p-2.5 shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-[#273338] to-[#2B5748] bg-clip-text text-transparent">
              Enter Tracking Number
            </h2>
          </div>

          <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-[#273338]/40">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input 
                className="w-full rounded-xl border-2 border-[#2B5748]/20 bg-white pl-12 pr-4 py-3.5 text-sm outline-none transition-all duration-200 focus:border-[#2B5748] focus:shadow-lg" 
                onChange={(event) => setTrackingNumber(event.target.value)} 
                placeholder="Enter tracking number (e.g., DCT1780000000000)" 
                required 
                value={trackingNumber} 
              />
            </div>
            <button 
              className="group/btn relative overflow-hidden rounded-xl bg-gradient-to-r from-[#2B5748] to-[#1f4036] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]" 
              type="submit"
              disabled={loading}
            >
              <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Tracking...
                  </>
                ) : (
                  <>
                    Track Shipment
                    <svg className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </span>
            </button>
          </form>

          {error && (
            <div className="mt-5 flex items-center gap-3 rounded-xl bg-red-50/90 p-4 text-sm font-medium text-red-700 backdrop-blur-sm border border-red-200 animate-shake">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          {/* Timeline Progress */}
          {shipment && (
            <div className="mt-8">
              <div className="relative">
                {/* Progress Bar Background */}
                <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200 rounded-full" />
                {/* Progress Bar Fill */}
                <div 
                  className="absolute top-5 left-0 h-1 bg-gradient-to-r from-[#2B5748] to-[#9CB080] rounded-full transition-all duration-500"
                  style={{ width: `${(currentStep / steps.length) * 100}%` }}
                />
                
                {/* Steps */}
                <div className="relative flex justify-between">
                  {steps.map((step, idx) => {
                    const isCompleted = idx + 1 <= currentStep;
                    const isCurrent = idx + 1 === currentStep;
                    const stepStatus = getStatusInfo(step.key);
                    
                    return (
                      <div key={step.key} className="flex flex-col items-center text-center group/step">
                        <div className={`
                          relative z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                          ${isCompleted 
                            ? "bg-gradient-to-br from-[#2B5748] to-[#9CB080] shadow-lg shadow-[#2B5748]/30" 
                            : "bg-gray-200 border-2 border-gray-300"
                          }
                          ${isCurrent ? "ring-4 ring-[#9CB080]/30 scale-110" : ""}
                        `}>
                          {isCompleted ? (
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <div className={`w-2 h-2 rounded-full ${isCurrent ? "bg-[#2B5748] animate-pulse" : "bg-gray-400"}`} />
                          )}
                        </div>
                        <p className={`mt-2 text-xs font-semibold ${isCompleted ? "text-[#2B5748]" : "text-gray-400"}`}>
                          {step.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Parcel Details Sidebar */}
        <aside className="group relative rounded-2xl border border-[#2B5748]/10 bg-white/95 backdrop-blur-sm shadow-lg transition-all duration-300 hover:shadow-xl overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2B5748] via-[#9CB080] to-[#2B5748] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-xl bg-gradient-to-br from-[#2B5748] to-[#9CB080] p-2.5 shadow-md">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-[#273338] to-[#2B5748] bg-clip-text text-transparent">
                Parcel Details
              </h2>
            </div>

            {shipment ? (
              <div className="space-y-4">
                {/* Tracking Number */}
                <div className="rounded-xl bg-gradient-to-br from-[#f4f7f1] to-white p-4 border border-[#2B5748]/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-[#273338]/60 uppercase tracking-wider">Tracking Number</span>
                    <div className={`px-2 py-0.5 rounded-full text-xs font-bold ${getStatusInfo(shipment.status).color}`}>
                      {getStatusInfo(shipment.status).label}
                    </div>
                  </div>
                  <p className="font-mono text-lg font-bold text-[#2B5748]">{shipment.trackingNumber}</p>
                </div>

                {/* Status with Icon */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-[#f4f7f1] border border-[#2B5748]/10">
                  <div className={`p-2 rounded-lg ${getStatusInfo(shipment.status).color.split(' ')[0] === 'text-orange-600' ? 'bg-orange-100' : 
                    getStatusInfo(shipment.status).color.split(' ')[0] === 'text-blue-600' ? 'bg-blue-100' :
                    getStatusInfo(shipment.status).color.split(' ')[0] === 'text-green-600' ? 'bg-green-100' : 'bg-gray-100'}`}>
                    {shipment.status === "in_transit" && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 18H6a2 2 0 01-2-2V7a2 2 0 012-2h9a2 2 0 012 2v9a2 2 0 01-2 2h-1m-6 0a2 2 0 104 0m-4 0h4M8 18a2 2 0 104 0m0 0h4" />
                      </svg>
                    )}
                    {shipment.status === "delivered" && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    {(shipment.status === "pending" || shipment.status === "assigned" || shipment.status === "picked_up") && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-[#273338]/50">Current Status</p>
                    <p className="font-semibold text-[#273338]">{getStatusInfo(shipment.status).label}</p>
                  </div>
                </div>

                {/* Addresses */}
                <div className="space-y-3">
                  <div className="flex gap-3 p-3 rounded-xl bg-[#f4f7f1]/50 border border-[#2B5748]/10">
                    <svg className="w-5 h-5 text-[#2B5748] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="text-xs font-semibold text-[#273338]/60 uppercase tracking-wider">Pickup Address</p>
                      <p className="text-sm text-[#273338] mt-0.5">{shipment.pickupAddress}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 p-3 rounded-xl bg-[#f4f7f1]/50 border border-[#2B5748]/10">
                    <svg className="w-5 h-5 text-[#9CB080] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <div>
                      <p className="text-xs font-semibold text-[#273338]/60 uppercase tracking-wider">Delivery Address</p>
                      <p className="text-sm text-[#273338] mt-0.5">{shipment.deliveryAddress}</p>
                    </div>
                  </div>
                </div>

                {/* Estimated Delivery */}
                {shipment.eta && (
                  <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-[#2B5748]/5 to-[#9CB080]/5 border border-[#2B5748]/20">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-[#2B5748]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-sm font-semibold text-[#273338]">Estimated Delivery</p>
                    </div>
                    <p className="text-lg font-bold text-[#2B5748] mt-1">{shipment.eta}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center text-center py-8">
                <div className="w-20 h-20 rounded-full bg-[#f4f7f1] flex items-center justify-center mb-4">
                  <svg className="w-10 h-10 text-[#2B5748]/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <p className="text-[#273338]/60">Enter a tracking number above</p>
                <p className="text-sm text-[#273338]/40 mt-1">to view parcel details</p>
              </div>
            )}
          </div>
        </aside>
      </div>

      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </CustomerPage>
  );
}