import CustomerPage from "../../components/CustomerPage";
import DataTable from "../../components/DataTable";
import FieldGrid from "../../components/FieldGrid";

const pickupRows = [
  ["DCT-481995", "Pending", "Assigning agent"],
  ["DCT-481772", "Scheduled", "Vikram Singh"],
  ["DCT-481640", "Picked Up", "Aman Rao"],
];

export default function PickupRequestsPage() {
  return (
    <CustomerPage
      active="/pickup-requests"
      badge="Pickup"
      title="Pickup Requests"
      summary="Create new pickup requests, view pickup status, and check the assigned delivery agent."
    >
      <div className="space-y-5">
        <section className="card-lift rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
          <h2 className="text-2xl font-bold">New Pickup Request</h2>
          <div className="mt-5">
            <FieldGrid fields={["Pickup address", "Pickup date", "Time slot", "Parcel count"]} />
          </div>
          <button className="mt-5 rounded bg-[#2B5748] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#273338]">
            Request pickup
          </button>
        </section>

        <section className="card-lift rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
          <h2 className="text-2xl font-bold">Pickup Status</h2>
          <div className="mt-4">
            <DataTable columns="md:grid-cols-[130px_1fr_180px]" rows={pickupRows} />
          </div>
        </section>
      </div>
    </CustomerPage>
  );
}
