"use client";

import { useEffect, useState } from "react";

import AdminPage from "../../components/AdminPage";
import DataTable from "../../components/DataTable";
import { api } from "../../lib/api";

export default function ManageCustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCustomers() {
      try {
        setCustomers(await api.getCustomers());
      } catch (err) {
        setError(err.message);
      }
    }

    loadCustomers();
  }, []);

  const rows = customers.map((customer) => [
    customer.name,
    customer.email,
    customer.phone,
    customer.status,
  ]);

  return (
    <AdminPage active="/manage-customers" badge="Customers" title="Manage Customers" summary="View registered courier customers from the backend database.">
      <section className="rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-bold">Registered Customers</h2>
        <div className="mt-4">
          {error ? <p className="rounded bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p> : null}
          {rows.length ? <DataTable columns="md:grid-cols-[1fr_1fr_130px_110px]" rows={rows} /> : <p className="rounded bg-[#f4f7f1] p-4 text-sm font-semibold text-[#2B5748]">No customers found.</p>}
        </div>
      </section>
    </AdminPage>
  );
}
