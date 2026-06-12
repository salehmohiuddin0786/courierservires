import DataTable from "../components/DataTable";
import DriverPage from "../components/DriverPage";

const assignedShipments = [
  ["DCT-482910", "Aarav Gupta", "Sector 62, Noida", "In Transit", "Rs. 62"],
  ["DCT-482912", "Maya Iyer", "Baner, Pune", "Out For Delivery", "Rs. 48"],
  ["DCT-482917", "Kabir Sethi", "Malviya Nagar, Delhi", "Pickup Requested", "Rs. 55"],
];

const stats = [
  ["Assigned", "18"],
  ["Picked Up", "7"],
  ["Delivered", "11"],
  ["Today Earnings", "Rs. 1,860"],
];

export default function DriverDashboard() {
  return (
    <DriverPage
      active="/"
      badge="Delivery Agent Panel"
      title="Driver Delivery Workspace"
      summary="Review assigned shipments, accept or reject jobs, scan pickups, update status, verify OTP, capture proof, navigate routes, and monitor earnings."
    >
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(([label, value]) => (
            <section className="card-lift relative overflow-hidden rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm" key={label}>
              <div className="absolute right-[-28px] top-[-28px] h-20 w-20 rounded-full bg-[#9CB080]/25" />
              <p className="text-sm font-semibold text-[#618764]">{label}</p>
              <h2 className="mt-2 text-3xl font-bold">{value}</h2>
            </section>
          ))}
        </div>
        <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
          <section className="card-lift rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#618764]">Assigned Shipments</p>
                <h2 className="text-2xl font-bold">Today&apos;s Jobs</h2>
              </div>
              <a className="rounded bg-[#2B5748] px-4 py-2 text-sm font-bold text-white hover:bg-[#273338]" href="/assigned-shipments">View All</a>
            </div>
            <DataTable columns="md:grid-cols-[110px_130px_1fr_140px_80px]" rows={assignedShipments} />
          </section>
          <section className="card-lift rounded-lg border border-[#2B5748]/15 bg-[#2B5748] p-5 text-white shadow-sm">
            <p className="text-sm font-semibold text-[#9CB080]">Live GPS Tracking</p>
            <h2 className="mt-1 text-2xl font-bold">Vikram Singh</h2>
            <div className="mt-4 rounded bg-white/10 p-4 text-sm text-[#dfe8dc]">
              Current location: NH48, Neemrana. Next stop: Aarav Gupta, 8.1 km.
            </div>
            <a className="mt-4 block rounded bg-[#9CB080] px-4 py-3 text-center text-sm font-bold text-[#273338] hover:bg-white" href="/route-navigation">
              Start Route Navigation
            </a>
          </section>
        </div>
      </div>
    </DriverPage>
  );
}
