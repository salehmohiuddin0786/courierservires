import CustomerPage from "../../components/CustomerPage";
import DataTable from "../../components/DataTable";

const invoiceRows = [
  ["DCT-482910", "Paid", "Online receipt", "Download invoice"],
  ["DCT-481995", "Unpaid", "Payment pending", "Pay online"],
  ["DCT-481772", "COD", "COD details", "View COD"],
];

export default function PaymentsInvoicesPage() {
  return (
    <CustomerPage
      active="/payments-invoices"
      badge="Billing"
      title="Payments & Invoices"
      summary="Review paid and unpaid bookings, download invoices, view COD details, and check online payment receipts."
    >
      <section className="card-lift rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-bold">Paid / Unpaid Bookings</h2>
        <p className="mt-2 text-sm text-[#618764]">
          Download invoice, view COD details, and open online payment receipt.
        </p>
        <div className="mt-4">
          <DataTable
            columns="md:grid-cols-[130px_1fr_180px_160px]"
            rows={invoiceRows}
          />
        </div>
      </section>
    </CustomerPage>
  );
}
