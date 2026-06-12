"use client";

import { useEffect, useState } from "react";

import DriverPage from "../../components/DriverPage";
import { api } from "../../lib/api";
import { getSession } from "../../lib/session";

const statuses = ["assigned", "picked_up", "in_transit", "delivered", "cancelled"];

export default function UpdateStatusPage() {
  const [shipments, setShipments] = useState([]);
  const [shipmentId, setShipmentId] = useState("");
  const [status, setStatus] = useState("picked_up");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const session = typeof window !== "undefined" ? getSession() : null;

  useEffect(() => {
    if (!session?.user?.id) {
      return undefined;
    }

    let active = true;

    api.getAssignedShipments(session.user.id)
      .then((data) => {
        if (active) {
          setShipments(data);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
        }
      });

    return () => {
      active = false;
    };
  }, [session?.user?.id]);

  async function loadShipments() {
    if (!session?.user?.id) {
      return;
    }

    setShipments(await api.getAssignedShipments(session.user.id));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      await api.updateShipment(shipmentId, { status });
      setMessage("Shipment status updated.");
      await loadShipments();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <DriverPage active="/update-status" badge="Tracking" title="Update Status" summary="Move parcels through pickup, transit, out-for-delivery, failed, and delivered states.">
      <section className="rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-bold">Update Assigned Shipment</h2>
        <form className="mt-4 grid gap-4 md:grid-cols-[1fr_220px_160px]" onSubmit={handleSubmit}>
          <select className="min-w-0 rounded border border-[#2B5748]/20 px-4 py-3 text-sm outline-none focus:border-[#2B5748]" onChange={(event) => setShipmentId(event.target.value)} required value={shipmentId}>
            <option value="">Select shipment</option>
            {shipments.map((shipment) => <option key={shipment.id} value={shipment.id}>{shipment.trackingNumber}</option>)}
          </select>
          <select className="rounded border border-[#2B5748]/20 px-4 py-3 text-sm outline-none focus:border-[#2B5748]" onChange={(event) => setStatus(event.target.value)} value={status}>
            {statuses.map((item) => <option key={item} value={item}>{item.replaceAll("_", " ")}</option>)}
          </select>
          <button className="rounded bg-[#2B5748] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#273338]" type="submit">
            Update
          </button>
        </form>
        {message ? <p className="mt-4 rounded bg-green-50 p-3 text-sm font-semibold text-green-800">{message}</p> : null}
        {error ? <p className="mt-4 rounded bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p> : null}
      </section>
    </DriverPage>
  );
}
