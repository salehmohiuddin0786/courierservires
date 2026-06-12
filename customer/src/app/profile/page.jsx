"use client";

import CustomerPage from "../../components/CustomerPage";
import DataTable from "../../components/DataTable";
import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { getSession, saveSession } from "../../lib/session";

const emptyProfile = {
  name: "",
  phone: "",
  email: "",
  address: "",
  status: "active",
};

export default function ProfilePage() {
  const [session, setSession] = useState(null);
  const [profileData, setProfileData] = useState(emptyProfile);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      const currentSession = getSession();
      setSession(currentSession);

      if (!currentSession?.user?.id) {
        setLoading(false);
        return;
      }

      const sessionUser = currentSession.user;
      setProfileData({
        name: sessionUser.name || "",
        phone: sessionUser.phone || "",
        email: sessionUser.email || "",
        address: sessionUser.address || "",
        status: sessionUser.status || "active",
      });

      try {
        const customer = await api.getCustomer(currentSession.user.id);
        setProfileData({
          name: customer.name || "",
          phone: customer.phone || "",
          email: customer.email || "",
          address: customer.address || "",
          status: customer.status || "active",
        });
        const nextSession = { ...currentSession, user: { ...currentSession.user, ...customer } };
        saveSession(nextSession);
        setSession(nextSession);
      } catch (err) {
        setError(err.message || "Unable to load latest profile details.");
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  const savedAddresses = profileData.address
    ? [["Primary", "Default", profileData.address, "Saved profile address"]]
    : [];

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!session?.user?.id) {
      setError("Please login before updating your profile.");
      return;
    }

    setSaving(true);
    try {
      const updatedCustomer = await api.updateCustomer(session.user.id, {
        name: profileData.name,
        phone: profileData.phone,
        email: profileData.email,
        address: profileData.address,
      });
      const nextSession = { ...session, user: { ...session.user, ...updatedCustomer } };
      saveSession(nextSession);
      setSession(nextSession);
      setProfileData({
        name: updatedCustomer.name || "",
        phone: updatedCustomer.phone || "",
        email: updatedCustomer.email || "",
        address: updatedCustomer.address || "",
        status: updatedCustomer.status || "active",
      });
      setMessage("Profile updated successfully.");
    } catch (err) {
      setError(err.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <CustomerPage
      active="/profile"
      badge="Profile"
      title="Profile & Settings"
      summary="Manage name, mobile, email, password, and saved addresses for your customer account."
    >
      <div className="space-y-6">
        {/* Profile Information Section */}
        <section className="group relative rounded-2xl border border-[#2B5748]/10 bg-white/95 backdrop-blur-sm p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
          {/* Decorative top bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2B5748] via-[#9CB080] to-[#2B5748] rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2B5748] to-[#9CB080] flex items-center justify-center shadow-md">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-[#273338] to-[#2B5748] bg-clip-text text-transparent">
                Personal Information
              </h2>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#9CB080]/10 px-3 py-1 text-xs font-semibold text-[#2B5748]">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Verified Account
            </span>
          </div>
          
          {loading ? (
            <div className="mt-5 rounded-xl border border-[#2B5748]/10 bg-[#f4f7f1] p-4 text-sm font-medium text-[#273338]/60">
              Loading profile details...
            </div>
          ) : (
            <form className="mt-5 space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-[#2B5748]">Name</span>
                  <input
                    className="mt-2 w-full rounded-xl border border-[#2B5748]/15 bg-[#f4f7f1] px-3 py-3 text-sm text-[#273338] outline-none transition focus:border-[#2B5748] focus:bg-white"
                    onChange={(event) => setProfileData({ ...profileData, name: event.target.value })}
                    required
                    value={profileData.name}
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-semibold text-[#2B5748]">Mobile</span>
                  <input
                    className="mt-2 w-full rounded-xl border border-[#2B5748]/15 bg-[#f4f7f1] px-3 py-3 text-sm text-[#273338] outline-none transition focus:border-[#2B5748] focus:bg-white"
                    onChange={(event) => setProfileData({ ...profileData, phone: event.target.value })}
                    required
                    type="tel"
                    value={profileData.phone}
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-semibold text-[#2B5748]">Email</span>
                  <input
                    className="mt-2 w-full rounded-xl border border-[#2B5748]/15 bg-[#f4f7f1] px-3 py-3 text-sm text-[#273338] outline-none transition focus:border-[#2B5748] focus:bg-white"
                    onChange={(event) => setProfileData({ ...profileData, email: event.target.value })}
                    required
                    type="email"
                    value={profileData.email}
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-semibold text-[#2B5748]">Account Status</span>
                  <div className="mt-2 rounded-xl border border-[#2B5748]/15 bg-[#f4f7f1] px-3 py-3 text-sm font-semibold capitalize text-[#618764]">
                    {profileData.status}
                  </div>
                </label>

                <label className="block md:col-span-2">
                  <span className="text-sm font-semibold text-[#2B5748]">Address</span>
                  <textarea
                    className="mt-2 min-h-[100px] w-full rounded-xl border border-[#2B5748]/15 bg-[#f4f7f1] px-3 py-3 text-sm text-[#273338] outline-none transition focus:border-[#2B5748] focus:bg-white"
                    onChange={(event) => setProfileData({ ...profileData, address: event.target.value })}
                    value={profileData.address}
                  />
                </label>
              </div>

              {message && (
                <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                  {message}
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {error}
                </div>
              )}

              <button
                className="group/btn relative overflow-hidden rounded-xl bg-gradient-to-r from-[#2B5748] to-[#1f4036] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:shadow-lg disabled:opacity-60 transform hover:scale-[1.02] active:scale-[0.98]"
                disabled={saving}
                type="submit"
              >
                <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {saving ? "Updating..." : "Update Profile"}
                  <svg className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </button>
            </form>
          )}
        </section>

        {/* Saved Addresses Section */}
        <section className="group relative rounded-2xl border border-[#2B5748]/10 bg-white/95 backdrop-blur-sm p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
          {/* Decorative top bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2B5748] via-[#9CB080] to-[#2B5748] rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2B5748] to-[#9CB080] flex items-center justify-center shadow-md">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-[#273338] to-[#2B5748] bg-clip-text text-transparent">
                Saved Addresses
              </h2>
            </div>
            <button
              className="inline-flex items-center gap-2 rounded-lg bg-[#2B5748]/10 px-4 py-2 text-sm font-semibold text-[#2B5748] transition-all duration-200 hover:bg-[#2B5748] hover:text-white"
              type="button"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add New Address
            </button>
          </div>
          
          <div className="mt-4 overflow-x-auto">
            {savedAddresses.length ? (
              <DataTable columns="md:grid-cols-[110px_120px_1fr_180px]" rows={savedAddresses} />
            ) : (
              <div className="rounded-xl border border-[#2B5748]/10 bg-[#f4f7f1] p-4 text-sm text-[#273338]/60">
                No saved address yet. Add your address in Personal Information and update your profile.
              </div>
            )}
          </div>
        </section>

        {/* Security Section - Additional */}
        <section className="group relative rounded-2xl border border-[#2B5748]/10 bg-white/95 backdrop-blur-sm p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2B5748] via-[#9CB080] to-[#2B5748] rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2B5748] to-[#9CB080] flex items-center justify-center shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-[#273338] to-[#2B5748] bg-clip-text text-transparent">
              Security Settings
            </h2>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center justify-between p-4 rounded-xl bg-[#f4f7f1] border border-[#2B5748]/10">
              <div>
                <p className="font-semibold text-[#273338]">Two-Factor Authentication</p>
                <p className="text-sm text-[#273338]/60">Add an extra layer of security</p>
              </div>
              <button className="rounded-lg bg-[#2B5748] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#273338]">
                Enable
              </button>
            </div>
            
            <div className="flex items-center justify-between p-4 rounded-xl bg-[#f4f7f1] border border-[#2B5748]/10">
              <div>
                <p className="font-semibold text-[#273338]">Session Management</p>
                <p className="text-sm text-[#273338]/60">Manage active sessions</p>
              </div>
              <button className="rounded-lg bg-[#2B5748] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#273338]">
                View
              </button>
            </div>
          </div>
        </section>

        {/* Recent Activity Section */}
        <section className="group relative rounded-2xl border border-[#2B5748]/10 bg-white/95 backdrop-blur-sm p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2B5748] via-[#9CB080] to-[#2B5748] rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2B5748] to-[#9CB080] flex items-center justify-center shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-[#273338] to-[#2B5748] bg-clip-text text-transparent">
              Recent Activity
            </h2>
          </div>
          
          <div className="space-y-3">
            {[
              { action: "Password changed", time: "2 days ago", icon: "key" },
              { action: "Profile updated", time: "5 days ago", icon: "user" },
              { action: "New address added", time: "1 week ago", icon: "home" },
            ].map((activity, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-[#f4f7f1]/50 hover:bg-[#f4f7f1] transition-colors duration-200">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#2B5748]/10 flex items-center justify-center">
                    {activity.icon === "key" && (
                      <svg className="w-4 h-4 text-[#2B5748]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                      </svg>
                    )}
                    {activity.icon === "user" && (
                      <svg className="w-4 h-4 text-[#2B5748]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    )}
                    {activity.icon === "home" && (
                      <svg className="w-4 h-4 text-[#2B5748]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-[#273338]">{activity.action}</p>
                    <p className="text-xs text-[#273338]/50">{activity.time}</p>
                  </div>
                </div>
                <svg className="w-4 h-4 text-[#273338]/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            ))}
          </div>
        </section>
      </div>
    </CustomerPage>
  );
}
