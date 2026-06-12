"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CustomerPage from "../../components/CustomerPage";
import DataTable from "../../components/DataTable";
import { api } from "../../lib/api";
import { getSession } from "../../lib/session";

export default function MyShipmentsPage() {
  const [shipments, setShipments] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const session = typeof window !== "undefined" ? getSession() : null;

  useEffect(() => {
    async function loadShipments() {
      if (!session?.user?.id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await api.getShipments(session.user.id);
        setShipments(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadShipments();
  }, [session?.user?.id]);

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case "delivered": return "text-green-700 bg-green-100 border-green-200";
      case "in transit": return "text-blue-700 bg-blue-100 border-blue-200";
      case "pending": return "text-orange-700 bg-orange-100 border-orange-200";
      case "picked up": return "text-purple-700 bg-purple-100 border-purple-200";
      case "assigned": return "text-indigo-700 bg-indigo-100 border-indigo-200";
      default: return "text-gray-700 bg-gray-100 border-gray-200";
    }
  };

  const getPaymentStatusColor = (price) => {
    return price && price !== "Not set" && price !== "Rs. 0" 
      ? "text-green-700 bg-green-100" 
      : "text-red-700 bg-red-100";
  };

  const getStatusBadgeIcon = (status) => {
    switch(status?.toLowerCase()) {
      case "delivered": return "check";
      case "in transit": return "truck";
      case "pending": return "clock";
      case "picked up": return "package";
      default: return "help";
    }
  };

  const filteredShipments = shipments.filter(shipment => {
    if (filterStatus === "all") return true;
    return shipment.status?.toLowerCase() === filterStatus.toLowerCase();
  });

  const stats = {
    total: shipments.length,
    delivered: shipments.filter(s => s.status?.toLowerCase() === "delivered").length,
    inTransit: shipments.filter(s => s.status?.toLowerCase() === "in transit").length,
    pending: shipments.filter(s => s.status?.toLowerCase() === "pending").length,
  };

  const rows = filteredShipments.map((shipment) => [
    shipment.trackingNumber,
    shipment.status,
    shipment.price ? `Rs. ${shipment.price}` : "Not set",
    shipment.deliveryAddress,
  ]);

  return (
    <CustomerPage
      active="/my-shipments"
      badge="Shipments"
      title="My Shipments"
      summary="View all booked parcels with status, tracking number, payment status, and shipment details."
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        {session && shipments.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="group relative overflow-hidden rounded-2xl bg-white p-5 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2B5748] via-[#9CB080] to-[#2B5748] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#273338]/60">Total Shipments</p>
                  <p className="mt-1 text-3xl font-bold text-[#273338]">{stats.total}</p>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-[#2B5748]/10 to-[#9CB080]/10 p-3">
                  <svg className="w-6 h-6 text-[#2B5748]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-white p-5 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-600 via-green-400 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#273338]/60">Delivered</p>
                  <p className="mt-1 text-3xl font-bold text-green-600">{stats.delivered}</p>
                </div>
                <div className="rounded-xl bg-green-100 p-3">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-white p-5 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-blue-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#273338]/60">In Transit</p>
                  <p className="mt-1 text-3xl font-bold text-blue-600">{stats.inTransit}</p>
                </div>
                <div className="rounded-xl bg-blue-100 p-3">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 18H6a2 2 0 01-2-2V7a2 2 0 012-2h9a2 2 0 012 2v9a2 2 0 01-2 2h-1m-6 0a2 2 0 104 0m-4 0h4M8 18a2 2 0 104 0m0 0h4" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-white p-5 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-600 via-orange-400 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#273338]/60">Pending</p>
                  <p className="mt-1 text-3xl font-bold text-orange-600">{stats.pending}</p>
                </div>
                <div className="rounded-xl bg-orange-100 p-3">
                  <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Shipments Section */}
        <section className="group relative overflow-hidden rounded-2xl border border-[#2B5748]/10 bg-white/95 backdrop-blur-sm shadow-lg transition-all duration-300 hover:shadow-xl">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2B5748] via-[#9CB080] to-[#2B5748] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-gradient-to-br from-[#2B5748] to-[#9CB080] p-2.5 shadow-md">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-[#273338] to-[#2B5748] bg-clip-text text-transparent">
                    All Booked Parcels
                  </h2>
                  <p className="text-sm text-[#273338]/60 mt-0.5">
                    {filteredShipments.length} shipment{filteredShipments.length !== 1 ? 's' : ''} found
                  </p>
                </div>
              </div>

              {/* Filter Dropdown */}
              {session && shipments.length > 0 && (
                <div className="flex items-center gap-3">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="rounded-xl border-2 border-[#2B5748]/20 bg-white px-4 py-2 text-sm font-medium text-[#273338] outline-none focus:border-[#2B5748] transition-all"
                  >
                    <option value="all">All Status</option>
                    <option value="delivered">Delivered</option>
                    <option value="in transit">In Transit</option>
                    <option value="pending">Pending</option>
                    <option value="picked up">Picked Up</option>
                    <option value="assigned">Assigned</option>
                  </select>
                  
                  {!session && (
                    <Link 
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2B5748] to-[#1f4036] px-5 py-2.5 text-sm font-bold text-white transition-all hover:shadow-lg transform hover:scale-[1.02]" 
                      href="/login"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                      </svg>
                      Login to View
                    </Link>
                  )}
                </div>
              )}
            </div>

            <div className="mt-4">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full border-4 border-[#2B5748]/20 border-t-[#2B5748] animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-[#2B5748]/10 animate-pulse" />
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-[#273338]/60">Loading your shipments...</p>
                </div>
              ) : error ? (
                <div className="flex items-center gap-3 rounded-xl bg-red-50/90 p-4 text-sm font-medium text-red-700 backdrop-blur-sm border border-red-200">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {error}
                </div>
              ) : !session ? (
                <div className="flex flex-col items-center text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-[#f4f7f1] flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-[#2B5748]/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-[#273338]/70">Please login to view your shipments</p>
                  <p className="text-sm text-[#273338]/50 mt-1">Track and manage all your parcels in one place</p>
                </div>
              ) : rows.length ? (
                <div className="overflow-x-auto">
                  <DataTable 
                    columns="md:grid-cols-[180px_140px_120px_1fr]" 
                    rows={rows.map((row, idx) => {
                      const originalShipment = filteredShipments[idx];
                      const statusColor = getStatusColor(row[1]);
                      const paymentColor = getPaymentStatusColor(row[2]);
                      
                      return [
                        <span key="tracking" className="font-mono text-sm font-semibold text-[#2B5748]">{row[0]}</span>,
                        <span key="status" className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${statusColor}`}>
                          {row[1]}
                        </span>,
                        <span key="price" className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${paymentColor}`}>
                          {row[2]}
                        </span>,
                        <span key="address" className="text-sm text-[#273338]/70">{row[3]}</span>
                      ];
                    })}
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-[#f4f7f1] flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-[#2B5748]/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <p className="text-[#273338]/70">No shipments found</p>
                  <Link 
                    href="/book-shipment" 
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2B5748] to-[#1f4036] px-5 py-2.5 text-sm font-bold text-white transition-all hover:shadow-lg transform hover:scale-[1.02]"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Book Your First Shipment
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </CustomerPage>
  );
}
