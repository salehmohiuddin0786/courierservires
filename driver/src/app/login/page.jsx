"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { api } from "../../lib/api";
import { saveSession } from "../../lib/session";

export default function DriverLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const session = await api.login(form);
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
      <section className="w-full max-w-md rounded-lg border border-[#2B5748]/15 bg-white p-6 shadow-sm">
        <span className="rounded bg-[#9CB080] px-3 py-1 text-sm font-bold text-[#273338]">Driver Panel</span>
        <h1 className="mt-4 text-3xl font-bold">Driver Login</h1>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-semibold">
            Email
            <input className="mt-2 w-full rounded border border-[#2B5748]/20 px-4 py-3 outline-none focus:border-[#2B5748]" onChange={(event) => setForm({ ...form, email: event.target.value })} required type="email" value={form.email} />
          </label>
          <label className="block text-sm font-semibold">
            Password
            <input className="mt-2 w-full rounded border border-[#2B5748]/20 px-4 py-3 outline-none focus:border-[#2B5748]" onChange={(event) => setForm({ ...form, password: event.target.value })} required type="password" value={form.password} />
          </label>
          {error ? <p className="rounded bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p> : null}
          <button className="w-full rounded bg-[#2B5748] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#273338] disabled:opacity-60" disabled={loading} type="submit">
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          New driver? <Link className="font-bold text-[#2B5748]" href="/register">Register</Link>
        </p>
      </section>
    </main>
  );
}
