"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  ChevronRight,
  Clock,
  CreditCard,
  FileText,
  Headphones,
  Mail,
  MapPin,
  Package,
  Shield,
  Star,
  Truck,
  MessageCircle,
  ArrowUp,
  Phone,
  Award,
  Globe,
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

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { href: "/book-shipment", label: "Book Shipment", icon: Package, description: "Create new shipment" },
    { href: "/track-parcel", label: "Track Parcel", icon: MapPin, description: "Real-time tracking" },
    { href: "/my-shipments", label: "My Shipments", icon: Truck, description: "View all shipments" },
    { href: "/payments-invoices", label: "Payments & Invoices", icon: CreditCard, description: "Secure payments" },
    { href: "/support", label: "Support Center", icon: Headphones, description: "24/7 assistance" },
  ];

  const socialLinks = [
    { name: "Facebook", icon: FacebookIcon, url: "https://facebook.com", color: "hover:bg-[#1877f2]" },
    { name: "Instagram", icon: InstagramIcon, url: "https://instagram.com", color: "hover:bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af]" },
    { name: "LinkedIn", icon: LinkedinIcon, url: "https://linkedin.com", color: "hover:bg-[#0077b5]" },
    { name: "WhatsApp", icon: MessageCircle, url: "https://wa.me", color: "hover:bg-[#25D366]" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy", icon: Shield },
    { name: "Terms of Service", href: "/terms", icon: FileText },
    { name: "Customer Care", href: "/customer-care", icon: Headphones },
    { name: "Returns Policy", href: "/returns", icon: Package },
  ];

  const stats = [
    { value: "10K+", label: "Businesses Trust Us", icon: Award },
    { value: "24/7", label: "Customer Support", icon: Headphones },
    { value: "50+", label: "Cities Covered", icon: Globe },
    { value: "99.9%", label: "Delivery Success", icon: Star },
  ];

  return (
    <>
      <footer className="relative overflow-hidden bg-gradient-to-br from-[#273338] via-[#2a3a3f] to-[#273338] text-[#dfe8dc]">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#9CB080]/20 blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#618764]/20 blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#2B5748]/20 blur-3xl" />
        </div>

        {/* Stats Bar */}
        <div className="relative border-b border-white/10 bg-black/20 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-5 py-4 lg:px-8">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div key={idx} className="text-center group">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <Icon className="w-4 h-4 text-[#9CB080] group-hover:scale-110 transition-transform duration-300" />
                      <span className="text-xl font-bold text-white">{stat.value}</span>
                    </div>
                    <p className="text-xs text-[#dfe8dc]/60">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="relative mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1.2fr_1.2fr_1fr]">
            {/* Brand Column */}
            <div className="space-y-4">
              <Link
                className="group flex items-center gap-3 transition-all duration-300 hover:scale-105"
                href="/"
              >
                <div className="relative">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#9CB080] to-[#8aa573] opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />
                  <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#9CB080] to-[#8aa573] text-xl font-black text-[#273338] shadow-lg shadow-[#9CB080]/30">
                    DC
                  </div>
                </div>
                <div>
                  <span className="block text-xl font-bold tracking-tight text-white group-hover:text-[#9CB080] transition-colors duration-300">
                    Digital Crowd Tech
                  </span>
                  <span className="block text-sm font-medium text-[#9CB080] tracking-wide">
                    Courier Customer Portal
                  </span>
                </div>
              </Link>
              
              <p className="max-w-sm text-sm leading-relaxed text-[#dfe8dc]/80">
                Seamless shipment booking, real-time tracking, secure payments,
                and 24/7 support, all in one intelligent courier workspace.
              </p>
              
              <div className="flex items-center gap-2 pt-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-[#9CB080] text-[#9CB080]" />
                  ))}
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9CB080]">
                  Rated 4.8/5 by Customers
                </span>
              </div>

              {/* Trust Badges */}
              <div className="flex gap-2 pt-2">
                <div className="px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-semibold text-white/60">
                  SSL Secure
                </div>
                <div className="px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-semibold text-white/60">
                  PCI Compliant
                </div>
                <div className="px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-semibold text-white/60">
                  GDPR Ready
                </div>
              </div>
            </div>

            {/* Quick Links Column */}
            <div>
              <h3 className="relative mb-6 inline-block text-sm font-bold uppercase tracking-wider text-[#9CB080]">
                Quick Navigation
                <span className="absolute -bottom-1 left-0 h-0.5 w-full bg-gradient-to-r from-[#9CB080] to-transparent rounded-full" />
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <li key={link.href}>
                      <Link
                        className="group flex items-center gap-3 text-sm text-[#dfe8dc]/80 transition-all hover:translate-x-1 hover:text-[#9CB080]"
                        href={link.href}
                      >
                        <div className="p-1 rounded-lg bg-white/5 group-hover:bg-[#9CB080]/20 transition-colors">
                          <Icon className="h-3.5 w-3.5 text-[#9CB080]/60 group-hover:text-[#9CB080]" />
                        </div>
                        <div className="flex-1">
                          <span className="font-medium">{link.label}</span>
                          <p className="text-xs text-[#dfe8dc]/40">{link.description}</p>
                        </div>
                        <ChevronRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Contact & Support Column */}
            <div>
              <h3 className="relative mb-6 inline-block text-sm font-bold uppercase tracking-wider text-[#9CB080]">
                Support & Contact
                <span className="absolute -bottom-1 left-0 h-0.5 w-full bg-gradient-to-r from-[#9CB080] to-transparent rounded-full" />
              </h3>
              
              <div className="space-y-4">
                <div className="rounded-2xl border border-[#9CB080]/20 bg-white/5 p-4 backdrop-blur-sm transition-all hover:border-[#9CB080]/40">
                  <div className="mb-2 flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[#9CB080]" />
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9CB080]">
                      Email Support
                    </p>
                  </div>
                  <a
                    href="mailto:support@digitalcrowdtech.example"
                    className="text-sm font-medium text-white transition hover:text-[#9CB080] break-all"
                  >
                    support@digitalcrowdtech.example
                  </a>
                  <div className="mt-3 flex items-center gap-1 text-xs text-[#dfe8dc]/60">
                    <Clock className="h-3 w-3" />
                    <span>Response within 24 hours</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#9CB080]/20 bg-white/5 p-4 backdrop-blur-sm transition-all hover:border-[#9CB080]/40">
                  <div className="mb-2 flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#9CB080]" />
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9CB080]">
                      Phone Support
                    </p>
                  </div>
                  <a
                    href="tel:+11234567890"
                    className="text-sm font-medium text-white transition hover:text-[#9CB080]"
                  >
                    +1 (234) 567-8900
                  </a>
                  <div className="mt-3 flex items-center gap-1 text-xs text-[#dfe8dc]/60">
                    <Clock className="h-3 w-3" />
                    <span>Mon-Fri, 9AM - 6PM EST</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Connect Column */}
            <div>
              <h3 className="relative mb-6 inline-block text-sm font-bold uppercase tracking-wider text-[#9CB080]">
                Connect With Us
                <span className="absolute -bottom-1 left-0 h-0.5 w-full bg-gradient-to-r from-[#9CB080] to-transparent rounded-full" />
              </h3>
              
              <div className="flex flex-wrap gap-3 mb-6">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      className={`group flex items-center gap-2 rounded-full border border-[#9CB080]/20 bg-white/5 px-4 py-2 text-sm font-semibold text-[#dfe8dc] backdrop-blur-sm transition-all hover:border-transparent ${social.color}`}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                      <span>{social.name}</span>
                    </a>
                  );
                })}
              </div>

              {/* Newsletter Signup */}
              <div className="rounded-2xl border border-[#9CB080]/20 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-xs font-semibold text-[#9CB080] mb-2">Stay Updated</p>
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="Your email address"
                    className="flex-1 px-3 py-2 text-xs rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-[#9CB080]"
                  />
                  <button className="px-3 py-2 rounded-lg bg-[#9CB080] text-[#273338] text-xs font-bold hover:bg-[#8aa573] transition-colors">
                    Subscribe
                  </button>
                </div>
                <p className="text-[10px] text-[#dfe8dc]/40 mt-2">Get updates about offers & new features</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative border-t border-white/10 bg-black/30 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-5 py-5 lg:px-8">
            <div className="flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
              <span className="text-center text-[#9CB080]/70 sm:text-left">
                © {currentYear} Digital Crowd Tech Courier. All rights reserved.
              </span>
              
              <div className="flex flex-wrap items-center justify-center gap-4">
                {legalLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="flex items-center gap-1 transition-all hover:text-[#9CB080] hover:translate-x-0.5"
                    >
                      <Icon className="h-3 w-3" />
                      <span>{link.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-gradient-to-r from-[#2B5748] to-[#1f4036] text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 animate-bounce-in"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <style jsx global>{`
        @keyframes bounce-in {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-bounce-in {
          animation: bounce-in 0.5s ease-out;
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
        }
        
        .animate-pulse {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </>
  );
}
