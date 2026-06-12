import DataTable from "./DataTable";
import DriverPage from "./DriverPage";

const jobs = [
  ["DCT-482910", "Aarav Gupta", "In Transit", "8.1 km"],
  ["DCT-482912", "Maya Iyer", "Out For Delivery", "13.2 km"],
  ["DCT-482917", "Kabir Sethi", "Pickup Requested", "2.4 km"],
];

export default function ModulePage({ active, badge, title, summary }) {
  return (
    <DriverPage active={active} badge={badge} title={title} summary={summary}>
      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <section className="card-lift rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
          <h2 className="text-2xl font-bold">Active Jobs</h2>
          <div className="mt-4">
            <DataTable columns="md:grid-cols-[120px_1fr_150px_100px]" rows={jobs} />
          </div>
        </section>
        <aside className="card-lift rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
          <h2 className="text-2xl font-bold">Quick Actions</h2>
          <div className="mt-4 space-y-3">
            {["Update Job", "Call Customer", "Open WhatsApp", "Submit Proof"].map((item) => (
              <button className="w-full rounded border border-[#2B5748]/15 bg-[#f4f7f1] px-4 py-3 text-left text-sm font-bold text-[#273338] transition hover:border-[#618764] hover:bg-[#9CB080]/25" key={item}>{item}</button>
            ))}
          </div>
        </aside>
      </div>
    </DriverPage>
  );
}
