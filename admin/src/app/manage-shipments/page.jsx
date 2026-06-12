"use client";

import { useEffect, useState } from "react";

import AdminPage from "../../components/AdminPage";
import DataTable from "../../components/DataTable";
import { api } from "../../lib/api";

export default function ManageShipmentsPage() {
  const [shipments, setShipments] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [selectedShipment, setSelectedShipment] = useState("");
  const [selectedDriver, setSelectedDriver] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadData() {
    const [shipmentData, driverData] = await Promise.all([api.getShipments(), api.getDrivers()]);
    setShipments(shipmentData);
    setDrivers(driverData);
  }

  useEffect(() => {
    let active = true;

    Promise.all([api.getShipments(), api.getDrivers()])
      .then(([shipmentData, driverData]) => {
        if (!active) {
          return;
        }

        setShipments(shipmentData);
        setDrivers(driverData);
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleAssign(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      await api.assignDriver(selectedShipment, selectedDriver);
      setMessage("Driver assigned successfully.");
      setSelectedShipment("");
      setSelectedDriver("");
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  const rows = shipments.map((shipment) => [
    shipment.trackingNumber,
    shipment.customer?.name || "Customer",
    shipment.driver?.name || "Not assigned",
    shipment.status,
    shipment.price ? `Rs. ${shipment.price}` : "Not set",
  ]);

  return (
    <AdminPage active="/manage-shipments" badge="Shipments" title="Manage Shipments" summary="Review, route, and assign courier shipments from the backend database.">
      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <section className="rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
          <h2 className="text-2xl font-bold">Live Shipment Queue</h2>
          <div className="mt-4">
            {error ? <p className="mb-3 rounded bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p> : null}
            {message ? <p className="mb-3 rounded bg-green-50 p-3 text-sm font-semibold text-green-800">{message}</p> : null}
            {rows.length ? <DataTable columns="md:grid-cols-[160px_1fr_1fr_130px_100px]" rows={rows} /> : <p className="rounded bg-[#f4f7f1] p-4 text-sm font-semibold text-[#2B5748]">No shipments found.</p>}
          </div>
        </section>
        <aside className="rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
          <h2 className="text-2xl font-bold">Assign Driver</h2>
          <form className="mt-4 space-y-3" onSubmit={handleAssign}>
            <select className="w-full rounded border border-[#2B5748]/20 px-4 py-3 text-sm outline-none focus:border-[#2B5748]" onChange={(event) => setSelectedShipment(event.target.value)} required value={selectedShipment}>
              <option value="">Select shipment</option>
              {shipments.map((shipment) => <option key={shipment.id} value={shipment.id}>{shipment.trackingNumber}</option>)}
            </select>
            <select className="w-full rounded border border-[#2B5748]/20 px-4 py-3 text-sm outline-none focus:border-[#2B5748]" onChange={(event) => setSelectedDriver(event.target.value)} required value={selectedDriver}>
              <option value="">Select driver</option>
              {drivers.map((driver) => <option key={driver.id} value={driver.id}>{driver.name}</option>)}
            </select>
            <button className="w-full rounded bg-[#2B5748] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#273338]" type="submit">
              Assign
            </button>
          </form>
        </aside>
      </div>
    </AdminPage>
  );
}
