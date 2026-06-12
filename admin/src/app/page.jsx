"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Package,
  Clock,
  TrendingUp,
  DollarSign,
  MapPin,
  Truck,
  Users,
  AlertCircle,
  ChevronRight,
  Search,
  LayoutDashboard,
  Headphones,
  Settings,
  LogOut,
  Menu,
  X,
  MessageCircle,
  Mail,
  Sun,
} from "lucide-react";

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M14 8.5V6.8c0-.8.2-1.3 1.3-1.3H17V2.6c-.8-.1-1.6-.2-2.4-.2-2.4 0-4.1 1.5-4.1 4.2v1.9H7.8v3.2h2.7v8.1H14v-8.1h2.8l.4-3.2H14Z" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M6.8 9.5H3.5v10h3.3v-10ZM5.2 4.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.5 14c0-3-1.6-4.8-4.1-4.8-1.7 0-2.7.9-3.1 1.7V9.5H10v10h3.3v-5.2c0-1.4.7-2.2 1.9-2.2 1.1 0 1.8.8 1.8 2.3v5.1h3.4V14Z" />
  </svg>
);

const stats = [
  { label: "Active Shipments", value: "1,284", helper: "+18 today", icon: Package, trend: "up" },
  { label: "Pending Pickups", value: "96", helper: "22 urgent", icon: Clock, trend: "warning" },
  { label: "Daily Revenue", value: "Rs. 4.82L", helper: "+12.4%", icon: TrendingUp, trend: "up" },
  { label: "COD Balance", value: "Rs. 1.37L", helper: "43 orders", icon: DollarSign, trend: "stable" },
];

const shipments = [
  { id: "DCT-482910", route: "Delhi → Jaipur", customer: "Vikram Singh", status: "In Transit", amount: "Rs. 540", eta: "Today" },
  { id: "DCT-482911", route: "Noida → Lucknow", customer: "Pending", status: "Pickup Requested", amount: "Rs. 760", eta: "Tomorrow" },
  { id: "DCT-482912", route: "Mumbai → Pune", customer: "Aman Rao", status: "Out For Delivery", amount: "Rs. 290", eta: "Today" },
  { id: "DCT-482913", route: "Kolkata → Siliguri", customer: "Priya Das", status: "Picked Up", amount: "Rs. 610", eta: "2 days" },
];

const menuItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Shipments", href: "/manage-shipments", icon: Package },
  { label: "Assign Agents", href: "/assign-delivery-agents", icon: Users },
  { label: "Reports", href: "/reports-analytics", icon: TrendingUp },
  { label: "Support Tickets", href: "/customer-support-tickets", icon: Headphones },
  { label: "Settings", href: "/manage-service-areas", icon: Settings },
];

export default function AdminDashboard() {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [greeting, setGreeting] = useState("");
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const formattedTime = currentDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 18) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case "In Transit": return "text-blue-700 bg-blue-100";
      case "Out For Delivery": return "text-purple-700 bg-purple-100";
      case "Pickup Requested": return "text-orange-700 bg-orange-100";
      case "Picked Up": return "text-indigo-700 bg-indigo-100";
      default: return "text-gray-700 bg-gray-100";
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7f1]">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden rounded-lg bg-[#2B5748] p-2 text-white shadow-lg"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sticky Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-40 h-screen w-64 bg-gradient-to-b from-[#273338] to-[#2a3a3f] shadow-2xl
        transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-5 border-b border-white/10">
            <Link href="/" className="block">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#9CB080] text-lg font-black text-[#273338]">
                  AD
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Admin Portal</p>
                  <p className="text-[10px] font-semibold uppercase text-[#9CB080]">Operations, finance, dispatch</p>
                </div>
              </div>
            </Link>
          </div>

          {/* Close button on mobile */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="absolute top-4 right-4 lg:hidden text-white/70 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#9CB080]/60">Quick Links</p>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
                    ${isActive
                      ? "bg-[#9CB080] text-[#273338] shadow-md"
                      : "text-[#dfe8dc] hover:bg-white/10 hover:text-white"
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Connect Section */}
          <div className="p-4 border-t border-white/10">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9CB080]/60 mb-3">Connect</p>
            <div className="flex gap-2 mb-4">
              <a href="#" className="p-1.5 rounded-lg bg-white/10 hover:bg-[#0077b5] transition-colors">
                <LinkedinIcon className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="p-1.5 rounded-lg bg-white/10 hover:bg-[#1877f2] transition-colors">
                <FacebookIcon className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="p-1.5 rounded-lg bg-white/10 hover:bg-gradient-to-r from-[#f58529] to-[#dd2a7b] transition-colors">
                <InstagramIcon className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="p-1.5 rounded-lg bg-white/10 hover:bg-[#25D366] transition-colors">
                <MessageCircle className="w-4 h-4 text-white" />
              </a>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/50">
              <Mail className="w-3 h-3" />
              <span className="truncate">admin-support@digitalcrowdtech.example</span>
            </div>
          </div>

          {/* Logout */}
          <div className="p-4 border-t border-white/10">
            <button className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/20 transition-all duration-200">
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen lg:pl-64">
        {/* Top Bar */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#2B5748]/15 shadow-sm">
          <div className="flex items-center justify-between px-4 py-3 lg:px-8">
            <div className="hidden lg:block">
              <h1 className="text-lg font-bold text-[#273338]">Dashboard</h1>
              <p className="text-xs text-[#273338]/50">{greeting}, Admin</p>
            </div>
            <div className="flex items-center gap-4 ml-auto lg:ml-0">
              <div className="flex items-center gap-2 text-sm text-[#273338]/70">
                <Sun className="w-4 h-4 text-orange-500" />
                <span>34 C</span>
                <span className="text-[#273338]/30">|</span>
                <span>ENG</span>
                <span className="text-[#273338]/30">|</span>
                <span>{formattedDate}</span>
                <span className="hidden sm:inline">{formattedTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="p-4 lg:p-8">
          <section className="mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#273338] via-[#2B5748] to-[#273338] p-5 text-white shadow-xl shadow-[#273338]/15">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#9CB080]/30 bg-white/10 px-3 py-1 text-xs font-semibold text-[#dfe8dc]">
                  <LayoutDashboard className="h-3.5 w-3.5 text-[#9CB080]" />
                  Operations Command Center
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Courier Control Dashboard</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#dfe8dc]/80">
                  Monitor shipments, pickups, COD balance, support pressure, and dispatch activity from one focused workspace.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-white/10 p-3">
                  <p className="text-xs text-[#dfe8dc]/60">SLA Health</p>
                  <p className="mt-1 text-xl font-bold text-[#9CB080]">96%</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/10 p-3">
                  <p className="text-xs text-[#dfe8dc]/60">Live Routes</p>
                  <p className="mt-1 text-xl font-bold text-white">42</p>
                </div>
                <div className="col-span-2 rounded-xl border border-white/10 bg-white/10 p-3 sm:col-span-1">
                  <p className="text-xs text-[#dfe8dc]/60">Risk Alerts</p>
                  <p className="mt-1 text-xl font-bold text-orange-200">3</p>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-xl border border-[#2B5748]/10 bg-white p-4 shadow-md transition-all hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 ${
                    stat.trend === "up" ? "bg-green-500" : stat.trend === "warning" ? "bg-orange-500" : "bg-[#9CB080]"
                  }`} />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#618764]">{stat.label}</p>
                      <p className="mt-1 text-2xl font-bold text-[#273338]">{stat.value}</p>
                      <p className={`mt-1 text-xs font-medium ${
                        stat.trend === 'up' ? 'text-green-600' : 
                        stat.trend === 'warning' ? 'text-orange-600' : 'text-[#273338]/50'
                      }`}>
                        {stat.helper}
                      </p>
                    </div>
                    <div className="rounded-lg bg-gradient-to-br from-[#2B5748]/10 to-[#9CB080]/10 p-2.5 transition-transform group-hover:scale-110">
                      <Icon className="w-5 h-5 text-[#2B5748]" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Shipments Table */}
            <div className="lg:col-span-2">
              <div className="rounded-xl border border-[#2B5748]/15 bg-white shadow-md overflow-hidden">
                <div className="p-4 border-b border-[#2B5748]/15 bg-gradient-to-r from-[#f4f7f1] to-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-bold text-[#273338]">Live Shipment Queue</h2>
                      <p className="text-xs text-[#273338]/50">Manage and track all shipments</p>
                    </div>
                    <Link
                      className="inline-flex items-center gap-1 rounded-lg bg-[#2B5748] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#273338] transition"
                      href="/manage-shipments"
                    >
                      <Package className="w-3.5 h-3.5" />
                      Create
                    </Link>
                  </div>
                </div>

                <div className="divide-y divide-[#2B5748]/10">
                  {shipments.map((shipment, idx) => (
                    <div key={idx} className="p-3 hover:bg-[#f4f7f1] transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-mono text-sm font-bold text-[#2B5748]">{shipment.id}</span>
                            <span className="text-xs text-[#273338]/50">{shipment.route}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm font-medium text-[#273338]">{shipment.customer}</span>
                            <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${getStatusColor(shipment.status)}`}>
                              {shipment.status}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-[#2B5748]">{shipment.amount}</p>
                          <p className="text-xs text-[#273338]/40">{shipment.eta}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3 border-t border-[#2B5748]/15 bg-[#f4f7f1]/50 flex justify-between items-center text-xs">
                  <span className="text-[#273338]/50">Showing {shipments.length} of {shipments.length} shipments</span>
                  <Link href="/manage-shipments" className="font-semibold text-[#2B5748] hover:text-[#273338] transition-colors flex items-center gap-1">
                    View All
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-4">
              {/* Quick Stats Card */}
              <div className="rounded-xl bg-gradient-to-br from-[#2B5748] to-[#1f4036] p-4 shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#9CB080]" />
                    <p className="text-xs font-semibold text-[#9CB080]">Service Demand</p>
                  </div>
                </div>
                <p className="text-xs text-white/70">Highest density: Central Delhi, Gurugram, Noida Expressway</p>
              </div>

              {/* Support Ticket */}
              <div className="rounded-xl border border-[#2B5748]/15 bg-white p-4 shadow-md">
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-orange-100 p-2">
                    <AlertCircle className="w-4 h-4 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#618764]">Support Tickets</p>
                    <p className="text-lg font-bold text-[#273338]">1 Open Issue</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-4 mt-6">
            {[
              { label: "View Reports", icon: TrendingUp, href: "/reports-analytics" },
              { label: "Manage Users", icon: Users, href: "/manage-customers" },
              { label: "COD Settlement", icon: DollarSign, href: "/cod-management" },
              { label: "Support Tickets", icon: Headphones, href: "/customer-support-tickets" },
            ].map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#2B5748]/15 bg-white p-3 text-sm font-semibold text-[#273338] transition-all hover:border-[#2B5748] hover:bg-[#f4f7f1]"
                >
                  <Icon className="w-4 h-4 text-[#2B5748]" />
                  {action.label}
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
