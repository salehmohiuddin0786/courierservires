import AdminPage from "./AdminPage";
import DataTable from "./DataTable";

const rows = [
  ["DCT-482910", "Delhi to Jaipur", "In Transit", "Vikram Singh"],
  ["DCT-482911", "Noida to Lucknow", "Pickup Requested", "Needs assignment"],
  ["DCT-482912", "Mumbai to Pune", "Out For Delivery", "Aman Rao"],
  ["DCT-482913", "Kolkata to Siliguri", "Picked Up", "Priya Das"],
];

export default function ModulePage({ active, badge, title, summary }) {
  return (
    <AdminPage active={active} badge={badge} title={title} summary={summary}>
      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <section className="card-lift rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold">Operational Table</h2>
            <button className="rounded bg-[#2B5748] px-4 py-2 text-sm font-bold text-white hover:bg-[#273338]">Add Record</button>
          </div>
          <div className="mt-4">
            <DataTable columns="md:grid-cols-[120px_1fr_150px_160px]" rows={rows} />
          </div>
        </section>
        <aside className="card-lift rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
          <h2 className="text-2xl font-bold">Controls</h2>
          <div className="mt-4 space-y-3 text-sm">
            {["Export CSV", "Send Notification", "Generate Report", "Audit Changes"].map((item) => (
              <button className="w-full rounded border border-[#2B5748]/15 bg-[#f4f7f1] px-4 py-3 text-left font-semibold hover:border-[#618764] hover:bg-[#9CB080]/25" key={item}>{item}</button>
            ))}
          </div>
        </aside>
      </div>
    </AdminPage>
  );
}
