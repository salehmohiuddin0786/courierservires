"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Footer from "./Footer";
import Header from "./Header";
import LoadingScreen from "./LoadingScreen";
import { getSession } from "../lib/session";

export default function CustomerPage({ active, badge, title, summary, children }) {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const session = getSession();

    if (!session?.user?.id) {
      router.replace("/login");
      return;
    }

    setAuthChecked(true);
    setIsVisible(true);
  }, [router]);

  if (!authChecked) {
    return (
      <main className="min-h-screen bg-[#f4f7f1] text-[#273338]">
        <LoadingScreen />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4f7f1] text-[#273338] relative overflow-x-hidden">
      <LoadingScreen />
      <Header active={active} />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#273338] via-[#2a3a3f] to-[#273338] text-white">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-[#618764]/30 blur-3xl animate-pulse" />
          <div className="absolute top-1/2 -left-40 w-80 h-80 rounded-full bg-[#9CB080]/20 blur-3xl animate-pulse delay-1000" />
          <div className="absolute -bottom-40 right-1/4 w-96 h-96 rounded-full bg-[#2B5748]/30 blur-3xl animate-pulse delay-2000" />
          
          {/* Floating particles */}
          <div className="absolute top-20 left-1/4 w-2 h-2 bg-[#9CB080]/40 rounded-full animate-float" />
          <div className="absolute top-40 right-1/3 w-3 h-3 bg-[#618764]/30 rounded-full animate-float-delayed" />
          <div className="absolute bottom-20 left-1/3 w-2 h-2 bg-[#9CB080]/30 rounded-full animate-float-slower" />
          <div className="absolute top-1/2 right-20 w-1.5 h-1.5 bg-white/20 rounded-full animate-ping" />
        </div>

        {/* Gradient border bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#9CB080]/50 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
          <div className={`transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {/* Badge with icon */}
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9CB080]/20 to-[#618764]/20 px-4 py-1.5 backdrop-blur-sm border border-[#9CB080]/30 shadow-lg mb-5">
              <div className="w-2 h-2 rounded-full bg-[#9CB080] animate-pulse" />
              <span className="text-sm font-semibold text-[#9CB080] tracking-wide">
                {badge}
              </span>
            </div>

            {/* Title with gradient */}
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl bg-gradient-to-r from-white via-[#9CB080] to-white bg-clip-text text-transparent">
              {title}
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#dfe8dc] md:text-lg md:leading-relaxed">
              {summary}
            </p>

            {/* Decorative line */}
            <div className="mt-6 flex items-center gap-3">
              <div className="w-12 h-0.5 bg-gradient-to-r from-[#9CB080] to-transparent rounded-full" />
              <span className="text-xs text-[#9CB080]/60 uppercase tracking-wider">Customer Portal</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="relative mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-10">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-[#2B5748]/[0.02] blur-3xl" />
          <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-[#9CB080]/[0.02] blur-3xl" />
        </div>

        {/* Content with entrance animation */}
        <div className={`relative transform transition-all duration-700 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="min-w-0 space-y-6">
            {children}
          </div>
        </div>
      </section>

      <Footer />

      {/* Animation styles */}
      <style jsx global>{`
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
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
        
        .animate-float-slower {
          animation: float-slower 10s ease-in-out infinite;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
        
        .delay-2000 {
          animation-delay: 2s;
        }
        
        /* Smooth page transitions */
        .page-enter {
          animation: fadeInUp 0.6s ease-out;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f4f7f1;
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #9CB080;
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #2B5748;
        }
      `}</style>
    </main>
  );
}
