import CustomerPage from "../../components/CustomerPage";
import FieldGrid from "../../components/FieldGrid";

export default function SupportPage() {
  return (
    <CustomerPage
      active="/support"
      badge="Support"
      title="Support / Complaint"
      summary="Raise tickets for shipment issues, payment issues, delivery delays, and other customer complaints."
    >
      <section className="card-lift rounded-lg border border-[#2B5748]/15 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-bold">Raise Ticket</h2>
        <div className="mt-5">
          <FieldGrid fields={["Shipment issue", "Payment issue", "Delivery delay", "Complaint details"]} />
        </div>
        <button className="mt-5 rounded bg-[#2B5748] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#273338]">
          Submit complaint
        </button>
      </section>
    </CustomerPage>
  );
}
