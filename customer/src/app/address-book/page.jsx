import CustomerPage from "../../components/CustomerPage";
import DataTable from "../../components/DataTable";
import FieldGrid from "../../components/FieldGrid";

const addresses = [
  ["Sender", "Home", "Sector 62, Noida", "Edit / Delete"],
  ["Sender", "Office", "Cyber City, Gurugram", "Edit / Delete"],
  ["Receiver", "Warehouse", "Malviya Nagar, Delhi", "Edit / Delete"],
];

export default function AddressBookPage() {
  return (
    <CustomerPage
      active="/address-book"
      badge="Addresses"
      title="Address Book"
      summary="Save sender and receiver addresses, then edit or delete saved addresses when needed."
    >
      <div className="space-y-5">
        <section className="card-lift rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
          <h2 className="text-2xl font-bold">Save Sender / Receiver Address</h2>
          <div className="mt-5">
            <FieldGrid fields={["Address type", "Contact name", "Mobile number", "Full address"]} />
          </div>
          <button className="mt-5 rounded bg-[#2B5748] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#273338]">
            Save address
          </button>
        </section>

        <section className="card-lift rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
          <h2 className="text-2xl font-bold">Saved Addresses</h2>
          <div className="mt-4">
            <DataTable columns="md:grid-cols-[110px_120px_1fr_130px]" rows={addresses} />
          </div>
        </section>
      </div>
    </CustomerPage>
  );
}
