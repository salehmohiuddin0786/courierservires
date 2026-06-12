"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import DataTable from "../../components/DataTable";
import DriverPage from "../../components/DriverPage";
import { api } from "../../lib/api";
import { getSession } from "../../lib/session";

export default function AssignedShipmentsPage() {
  const [shipments, setShipments] = useState([]);
  const [error, setError] = useState("");
  const session = typeof window !== "undefined" ? getSession() : null;

  useEffect(() => {
    async function loadShipments() {
      if (!session?.user?.id) {
        return;
      }

      try {
        setShipments(await api.getAssignedShipments(session.user.id));
      } catch (err) {
        setError(err.message);
      }
    }

    loadShipments();
  }, [session?.user?.id]);

  const rows = shipments.map((shipment) => [
    shipment.trackingNumber,
    shipment.customer?.name || "Customer",
    shipment.deliveryAddress,
    shipment.status,
  ]);

  return (
    <DriverPage active="/assigned-shipments" badge="Jobs" title="View Assigned Shipments" summary="Review pickup and delivery jobs assigned for the current shift.">
      <section className="rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold">Assigned Jobs</h2>
          {!session ? <Link className="rounded bg-[#2B5748] px-4 py-2 text-sm font-bold text-white" href="/login">Login</Link> : null}
        </div>
        <div className="mt-4">
          {error ? <p className="rounded bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p> : null}
          {rows.length ? <DataTable columns="md:grid-cols-[160px_1fr_1fr_130px]" rows={rows} /> : <p className="rounded bg-[#f4f7f1] p-4 text-sm font-semibold text-[#2B5748]">No assigned shipments found.</p>}
        </div>
      </section>
    </DriverPage>
  );
}
