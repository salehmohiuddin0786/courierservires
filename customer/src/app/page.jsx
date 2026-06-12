"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import CustomerPage from "../components/CustomerPage";

const stats = [
  { label: "Total shipments", value: "128", helper: "All booked parcels", trend: "+12%", icon: "package", color: "from-[#2B5748] to-[#1f4036]" },
  { label: "Pending pickup", value: "08", helper: "Pickup request queue", trend: "-3", icon: "clock", color: "from-[#9CB080] to-[#8aa573]" },
  { label: "In transit", value: "14", helper: "Live parcel movement", trend: "+5", icon: "truck", color: "from-[#2B5748] to-[#273338]" },
  { label: "Delivered", value: "106", helper: "Completed deliveries", trend: "+18%", icon: "check", color: "from-[#9CB080] to-[#2B5748]" },
];

const recentBookings = [
  { tracking: "DCT-482910", receiver: "Anaya Sharma", route: "Delhi → Jaipur", status: "In Transit", payment: "Paid", eta: "Today, 6:30 PM" },
  { tracking: "DCT-482406", receiver: "Rahul Mehta", route: "Mumbai → Pune", status: "Delivered", payment: "Paid", eta: "Yesterday" },
  { tracking: "DCT-481995", receiver: "Sana Khan", route: "Bengaluru → Mysuru", status: "Pending", payment: "Unpaid", eta: "Tomorrow" },
  { tracking: "DCT-481772", receiver: "Kabir Sethi", route: "Noida → Lucknow", status: "Booked", payment: "COD", eta: "2 days" },
];

export default function DashboardPage() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 18) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case "In Transit": return "text-blue-700 bg-blue-100 border-blue-200";
      case "Delivered": return "text-green-700 bg-green-100 border-green-200";
      case "Pending": return "text-orange-700 bg-orange-100 border-orange-200";
      case "Booked": return "text-purple-700 bg-purple-100 border-purple-200";
      default: return "text-gray-700 bg-gray-100 border-gray-200";
    }
  };

  const getPaymentColor = (payment) => {
    if (payment === "Paid") return "text-green-700 bg-green-100";
    if (payment === "COD") return "text-blue-700 bg-blue-100";
    return "text-red-700 bg-red-100";
  };

  return (
    <CustomerPage
      active="/"
      badge="Customer Dashboard"
      title={`${greeting}, Welcome Back!`}
      summary="Book shipments, track parcels, manage pickup requests, pay invoices, save addresses, and raise support tickets from one responsive customer portal."
    >
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2B5748] via-[#9CB080] to-[#2B5748] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#618764]">{stat.label}</p>
                  <p className="mt-2 text-3xl font-bold text-[#273338]">{stat.value}</p>
                  <p className="mt-1 text-xs text-[#2B5748]/60">{stat.helper}</p>
                  <p className={`mt-2 text-xs font-semibold flex items-center gap-1 ${
                    stat.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.trend.startsWith('+') ? (
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1v-5a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586l-4.293-4.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414 14.586 13H12z" clipRule="evenodd" />
                      </svg>
                    )}
                    {stat.trend} from last month
                  </p>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-[#2B5748]/10 to-[#9CB080]/10 p-3">
                  {stat.icon === "package" && (
                    <svg className="w-6 h-6 text-[#2B5748]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  )}
                  {stat.icon === "clock" && (
                    <svg className="w-6 h-6 text-[#9CB080]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  {stat.icon === "truck" && (
                    <svg className="w-6 h-6 text-[#2B5748]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 18H6a2 2 0 01-2-2V7a2 2 0 012-2h9a2 2 0 012 2v9a2 2 0 01-2 2h-1m-6 0a2 2 0 104 0m-4 0h4M8 18a2 2 0 104 0m0 0h4" />
                    </svg>
                  )}
                  {stat.icon === "check" && (
                    <svg className="w-6 h-6 text-[#9CB080]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Shipments and Track Parcel Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent Shipments - Takes 2/3 of space */}
          <div className="lg:col-span-2">
            <div className="group relative overflow-hidden rounded-2xl border border-[#2B5748]/10 bg-white/95 backdrop-blur-sm shadow-lg transition-all duration-300 hover:shadow-xl">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2B5748] via-[#9CB080] to-[#2B5748] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-sm font-semibold text-[#618764]">Recent Activity</p>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="rounded-xl bg-gradient-to-br from-[#2B5748] to-[#9CB080] p-2">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                      </div>
                      <h2 className="text-2xl font-bold bg-gradient-to-r from-[#273338] to-[#2B5748] bg-clip-text text-transparent">
                        My Shipments
                      </h2>
                    </div>
                  </div>
                  <Link
                    className="group/btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2B5748] to-[#1f4036] px-5 py-2.5 text-sm font-bold text-white transition-all hover:shadow-lg transform hover:scale-[1.02]"
                    href="/book-shipment"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Book New Shipment
                    <svg className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>

                <div className="overflow-hidden rounded-xl border border-[#2B5748]/15">
                  {/* Table Header */}
                  <div className="hidden md:grid grid-cols-[120px_1fr_150px_120px_100px] gap-3 bg-[#f4f7f1] px-4 py-3 text-xs font-semibold text-[#273338]/70 uppercase tracking-wider">
                    <span>Tracking</span>
                    <span>Receiver</span>
                    <span>Route</span>
                    <span>Status</span>
                    <span>Payment</span>
                  </div>
                  
                  {/* Table Rows */}
                  {recentBookings.map((booking, idx) => (
                    <div
                      className="grid gap-3 border-t border-[#2B5748]/10 p-4 text-sm transition-all hover:bg-[#9CB080]/10 md:grid-cols-[120px_1fr_150px_120px_100px] group/item"
                      key={booking.tracking}
                    >
                      <div>
                        <span className="md:hidden text-xs font-semibold text-[#273338]/60 block mb-1">Tracking</span>
                        <strong className="font-mono text-[#2B5748]">{booking.tracking}</strong>
                      </div>
                      <div>
                        <span className="md:hidden text-xs font-semibold text-[#273338]/60 block mb-1">Receiver</span>
                        <span className="font-medium text-[#273338]">{booking.receiver}</span>
                      </div>
                      <div>
                        <span className="md:hidden text-xs font-semibold text-[#273338]/60 block mb-1">Route</span>
                        <span className="flex items-center gap-1 text-[#273338]/70">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                          {booking.route}
                        </span>
                      </div>
                      <div>
                        <span className="md:hidden text-xs font-semibold text-[#273338]/60 block mb-1">Status</span>
                        <span className={`inline-flex rounded-full border px-2 py-1 text-xs font-semibold ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </div>
                      <div>
                        <span className="md:hidden text-xs font-semibold text-[#273338]/60 block mb-1">Payment</span>
                        <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${getPaymentColor(booking.payment)}`}>
                          {booking.payment}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <Link 
                  href="/my-shipments" 
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#2B5748] hover:text-[#273338] transition-colors"
                >
                  View all shipments
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Track Parcel Widget */}
          <div>
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2B5748] to-[#1f4036] p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#9CB080] via-white/50 to-[#9CB080] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="flex items-center gap-3 mb-4">
                <div className="rounded-xl bg-white/20 p-2">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#9CB080]">Quick Track</p>
                  <h3 className="text-xl font-bold text-white">Track Your Parcel</h3>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl bg-white/10 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-sm font-bold text-white">DCT-482910</span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#9CB080]">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#9CB080] animate-pulse" />
                      Live
                    </span>
                  </div>
                  <div className="space-y-2 text-sm text-white/80">
                    <p className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      Current: Neemrana Hub
                    </p>
                    <p className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Status: In Transit
                    </p>
                    <p className="flex items-center gap-2 text-[#9CB080]">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      ETA: Today, 6:30 PM
                    </p>
                  </div>
                </div>
                
                <Link
                  className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#9CB080] px-4 py-3 text-sm font-bold text-[#273338] transition-all hover:bg-white hover:shadow-lg transform hover:scale-[1.02]"
                  href="/track-parcel"
                >
                  Track Full Details
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="group relative overflow-hidden rounded-2xl border border-[#2B5748]/10 bg-white/95 backdrop-blur-sm p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2B5748] via-[#9CB080] to-[#2B5748] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-xl bg-gradient-to-br from-[#2B5748] to-[#9CB080] p-2">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-[#273338] to-[#2B5748] bg-clip-text text-transparent">
              Quick Actions
            </h2>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "New Pickup Request", icon: "truck", href: "/pickup-requests", color: "from-[#2B5748] to-[#1f4036]" },
              { label: "Download Invoice", icon: "document", href: "/payments-invoices", color: "from-[#9CB080] to-[#8aa573]" },
              { label: "Save Address", icon: "location", href: "/address-book", color: "from-[#2B5748] to-[#273338]" },
              { label: "Raise Support Ticket", icon: "support", href: "/support", color: "from-[#9CB080] to-[#2B5748]" },
            ].map((action) => (
              <Link
                key={action.label}
                className="group/action relative overflow-hidden rounded-xl border-2 border-[#2B5748]/20 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#2B5748]/40"
                href={action.href}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover/action:opacity-5 transition-opacity duration-300`} />
                <div className="relative flex items-center gap-3">
                  <div className="rounded-lg bg-gradient-to-br from-[#2B5748]/10 to-[#9CB080]/10 p-2">
                    {action.icon === "truck" && (
                      <svg className="w-5 h-5 text-[#2B5748]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 18H6a2 2 0 01-2-2V7a2 2 0 012-2h9a2 2 0 012 2v9a2 2 0 01-2 2h-1m-6 0a2 2 0 104 0m-4 0h4M8 18a2 2 0 104 0m0 0h4" />
                      </svg>
                    )}
                    {action.icon === "document" && (
                      <svg className="w-5 h-5 text-[#2B5748]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    )}
                    {action.icon === "location" && (
                      <svg className="w-5 h-5 text-[#2B5748]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    )}
                    {action.icon === "support" && (
                      <svg className="w-5 h-5 text-[#2B5748]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636L9.172 14.828M9.172 9.172l9.192 9.192M5.636 18.364l9.192-9.192" />
                      </svg>
                    )}
                  </div>
                  <span className="font-semibold text-[#273338]">{action.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </CustomerPage>
  );
}