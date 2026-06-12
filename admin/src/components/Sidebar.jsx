"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { adminMenuItems } from "./adminMenu";
import {
  LayoutDashboard,
  Package,
  Truck,
  Users,
  CreditCard,
  Headphones,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
} from "lucide-react";

// Map menu labels to icons
const iconMap = {
  Dashboard: LayoutDashboard,
  Shipments: Package,
  "In Transit": Truck,
  Customers: Users,
  "Payments & Invoices": CreditCard,
  "Support Tickets": Headphones,
  Settings: Settings,
};

export default function Sidebar({ active = "/" }) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Close mobile sidebar on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  // Handle responsive collapse
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsCollapsed(true);
      } else {
        setIsCollapsed(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setIsMobileOpen(!isMobileOpen);
    } else {
      setIsCollapsed(!isCollapsed);
    }
  };

  const isActiveLink = (href) => {
    return active === href || pathname === href;
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="fixed bottom-6 left-6 z-50 rounded-full bg-gradient-to-r from-[#2B5748] to-[#1f4036] p-3 text-white shadow-lg hover:shadow-xl transition-all duration-300 lg:hidden"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm animate-fadeIn"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 lg:top-5 left-0 z-40
          h-full lg:h-auto
          transition-all duration-300 ease-in-out
          ${isCollapsed && !isHovered && window.innerWidth >= 1024 ? 'lg:w-20' : 'lg:w-72'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${isCollapsed && !isHovered && window.innerWidth >= 1024 ? 'lg:mr-4' : ''}
        `}
        onMouseEnter={() => window.innerWidth >= 1024 && isCollapsed && setIsHovered(true)}
        onMouseLeave={() => window.innerWidth >= 1024 && isCollapsed && setIsHovered(false)}
      >
        <div className="relative h-full lg:h-auto rounded-none lg:rounded-2xl border border-[#2B5748]/15 bg-gradient-to-b from-[#273338] to-[#2a3a3f] shadow-2xl shadow-black/20 overflow-hidden">
          {/* Animated gradient border */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#9CB080] via-[#618764] to-[#9CB080] animate-pulse" />
          
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[#9CB080]/20 blur-2xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-[#618764]/20 blur-2xl" />
          </div>

          {/* Logo Section */}
          <div className={`p-5 border-b border-white/10 transition-all duration-300 ${isCollapsed && !isHovered && window.innerWidth >= 1024 ? 'lg:px-3' : ''}`}>
            <Link className="flex items-center gap-3 group" href="/">
              <div className="relative">
                <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-[#9CB080] to-[#8aa573] opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />
                <span className="relative grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#9CB080] to-[#8aa573] text-lg font-black text-[#273338] shadow-lg shadow-[#9CB080]/30 transition-all duration-300 group-hover:scale-105">
                  AD
                </span>
              </div>
              <div className={`overflow-hidden transition-all duration-300 ${isCollapsed && !isHovered && window.innerWidth >= 1024 ? 'lg:w-0 lg:opacity-0' : 'lg:w-auto lg:opacity-100'}`}>
                <span className="block text-base font-bold text-white group-hover:text-[#9CB080] transition-colors">
                  Admin Portal
                </span>
                <span className="block text-xs font-semibold uppercase text-[#9CB080] tracking-wide">
                  Courier Operations
                </span>
              </div>
            </Link>
          </div>

          {/* Collapse Toggle Button (Desktop only) */}
          <button
            onClick={toggleSidebar}
            className="hidden lg:flex absolute -right-3 top-20 z-50 h-6 w-6 items-center justify-center rounded-full bg-[#9CB080] text-[#273338] shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110"
          >
            {isCollapsed && !isHovered ? (
              <ChevronRight className="h-3 w-3" />
            ) : (
              <ChevronLeft className="h-3 w-3" />
            )}
          </button>

          {/* Navigation Menu */}
          <nav className="p-4 space-y-1.5 overflow-y-auto max-h-[calc(100vh-120px)] lg:max-h-[calc(100vh-180px)] custom-scrollbar">
            {adminMenuItems.map(([label, href], index) => {
              const isActive = isActiveLink(href);
              const Icon = iconMap[label] || Package;

              return (
                <Link
                  className={`
                    group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-300
                    ${isCollapsed && !isHovered && window.innerWidth >= 1024 ? 'lg:justify-center lg:px-2' : ''}
                    ${isActive
                      ? "bg-gradient-to-r from-[#9CB080] to-[#8aa573] text-[#273338] shadow-lg shadow-[#9CB080]/20"
                      : "text-[#dfe8dc] hover:bg-white/10 hover:text-white hover:translate-x-1"
                    }
                  `}
                  href={href}
                  key={label}
                  style={{ animationDelay: `${index * 24}ms` }}
                >
                  {/* Active indicator dot */}
                  {isActive && (
                    <div className="absolute -left-1 w-1 h-8 rounded-full bg-[#9CB080] animate-pulse hidden lg:block" />
                  )}
                  
                  {/* Icon */}
                  <Icon className={`h-5 w-5 transition-all duration-300 ${isActive ? 'text-[#273338]' : 'text-[#9CB080]/60 group-hover:text-[#9CB080]'} ${isCollapsed && !isHovered && window.innerWidth >= 1024 ? 'lg:mx-0' : ''}`} />
                  
                  {/* Label */}
                  <span className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${isCollapsed && !isHovered && window.innerWidth >= 1024 ? 'lg:w-0 lg:opacity-0' : 'lg:w-auto lg:opacity-100'}`}>
                    {label}
                  </span>

                  {/* Tooltip for collapsed state */}
                  {isCollapsed && !isHovered && window.innerWidth >= 1024 && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-[#273338] text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 shadow-lg pointer-events-none">
                      {label}
                    </div>
                  )}

                  {/* Hover arrow */}
                  {!isCollapsed && (
                    <ChevronRight className={`h-3 w-3 ml-auto opacity-0 transition-all duration-300 ${!isActive && 'group-hover:opacity-100 group-hover:translate-x-1'}`} />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Footer Section */}
          <div className={`absolute bottom-0 left-0 right-0 p-4 border-t border-white/10 bg-black/20 backdrop-blur-sm transition-all duration-300 ${isCollapsed && !isHovered && window.innerWidth >= 1024 ? 'lg:px-2' : ''}`}>
            <Link
              href="/login"
              className={`
                flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#dfe8dc] transition-all duration-300 hover:bg-red-500/20 hover:text-red-400 group
                ${isCollapsed && !isHovered && window.innerWidth >= 1024 ? 'lg:justify-center lg:px-2' : ''}
              `}
            >
              <LogOut className="h-5 w-5" />
              <span className={`overflow-hidden transition-all duration-300 ${isCollapsed && !isHovered && window.innerWidth >= 1024 ? 'lg:w-0 lg:opacity-0' : 'lg:w-auto lg:opacity-100'}`}>
                Logout
              </span>
            </Link>
          </div>
        </div>
      </aside>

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
        
        .menu-pop {
          animation: fadeInUp 0.4s ease-out backwards;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Custom scrollbar */
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #9CB080;
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #8aa573;
        }
      `}</style>
    </>
  );
}
