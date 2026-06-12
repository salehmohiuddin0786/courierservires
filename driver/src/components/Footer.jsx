export default function Footer() {
  return (
    <footer className="border-t border-[#9CB080]/20 bg-[#273338] text-[#dfe8dc]">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded bg-[#9CB080] text-lg font-black text-[#273338]">DA</span>
            <div>
              <h3 className="text-lg font-bold text-white">Delivery Agent Portal</h3>
              <p className="text-sm text-[#9CB080]">Fast dispatch, proof, GPS, earnings</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6">Manage assigned shipments, update delivery status, capture proof, and stay connected with customers.</p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase text-[#9CB080]">Quick Links</h3>
          <div className="mt-4 grid gap-2 text-sm">
            <a className="hover:text-[#9CB080]" href="/assigned-shipments">Assigned Shipments</a>
            <a className="hover:text-[#9CB080]" href="/route-navigation">Route Navigation</a>
            <a className="hover:text-[#9CB080]" href="/earnings-dashboard">Earnings</a>
            <a className="hover:text-[#9CB080]" href="/upload-delivery-proof">Delivery Proof</a>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase text-[#9CB080]">Connect</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {["WhatsApp", "Helpdesk", "Facebook", "LinkedIn"].map((item) => (
              <a className="rounded border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold hover:border-[#9CB080]" href="#" key={item}>{item}</a>
            ))}
          </div>
          <p className="mt-4 text-sm text-[#9CB080]">driver-support@digitalcrowdtech.example</p>
        </div>
      </div>
    </footer>
  );
}
