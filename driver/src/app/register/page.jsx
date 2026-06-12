"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { api } from "../../lib/api";
import { saveSession } from "../../lib/session";

export default function DriverRegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", vehicleNumber: "", licenseNumber: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const session = await api.register(form);
      saveSession(session);
      router.push("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#f4f7f1] px-4 py-8 text-[#273338]">
      <section className="w-full max-w-2xl rounded-lg border border-[#2B5748]/15 bg-white p-6 shadow-sm">
        <span className="rounded bg-[#9CB080] px-3 py-1 text-sm font-bold text-[#273338]">Driver Panel</span>
        <h1 className="mt-4 text-3xl font-bold">Create Driver Account</h1>
        <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
          {[
            ["name", "Name", "text"],
            ["email", "Email", "email"],
            ["phone", "Phone", "tel"],
            ["password", "Password", "password"],
            ["vehicleNumber", "Vehicle Number", "text"],
            ["licenseNumber", "License Number", "text"],
          ].map(([name, label, type]) => (
            <label className="block text-sm font-semibold" key={name}>
              {label}
              <input className="mt-2 w-full rounded border border-[#2B5748]/20 px-4 py-3 outline-none focus:border-[#2B5748]" onChange={(event) => setForm({ ...form, [name]: event.target.value })} required={["name", "email", "phone", "password"].includes(name)} type={type} value={form[name]} />
            </label>
          ))}
          {error ? <p className="rounded bg-red-50 p-3 text-sm font-semibold text-red-700 sm:col-span-2">{error}</p> : null}
          <button className="rounded bg-[#2B5748] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#273338] disabled:opacity-60 sm:col-span-2" disabled={loading} type="submit">
            {loading ? "Creating..." : "Register"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Already registered? <Link className="font-bold text-[#2B5748]" href="/login">Login</Link>
        </p>
      </section>
    </main>
  );
}
