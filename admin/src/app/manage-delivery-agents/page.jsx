"use client";

import { useEffect, useState } from "react";

import AdminPage from "../../components/AdminPage";
import DataTable from "../../components/DataTable";
import { api } from "../../lib/api";

export default function ManageDeliveryAgentsPage() {
  const [drivers, setDrivers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDrivers() {
      try {
        setDrivers(await api.getDrivers());
      } catch (err) {
        setError(err.message);
      }
    }

    loadDrivers();
  }, []);

  const rows = drivers.map((driver) => [
    driver.name,
    driver.email,
    driver.phone,
    driver.status,
  ]);

  return (
    <AdminPage active="/manage-delivery-agents" badge="Agents" title="Manage Delivery Agents" summary="View registered delivery agents and their current availability from the backend database.">
      <section className="rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-bold">Delivery Agents</h2>
        <div className="mt-4">
          {error ? <p className="rounded bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p> : null}
          {rows.length ? <DataTable columns="md:grid-cols-[1fr_1fr_130px_120px]" rows={rows} /> : <p className="rounded bg-[#f4f7f1] p-4 text-sm font-semibold text-[#2B5748]">No drivers found.</p>}
        </div>
      </section>
    </AdminPage>
  );
}
