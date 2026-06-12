import Footer from "./Footer";
import LoadingScreen from "./LoadingScreen";
import Sidebar from "./Sidebar";

export default function DriverPage({ active, badge, title, summary, children }) {
  return (
    <main className="min-h-screen bg-[#f4f7f1] text-[#273338]">
      <LoadingScreen />
      <section className="relative overflow-hidden border-b border-[#2B5748]/15 bg-[#273338] text-white">
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#618764]/20 blur-3xl" />
        <div className="absolute bottom-[-80px] left-1/3 h-44 w-44 rounded-full bg-[#9CB080]/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 py-9 lg:px-8">
          <span className="rounded bg-[#9CB080] px-3 py-1 text-sm font-bold text-[#273338]">{badge}</span>
          <h1 className="mt-4 text-3xl font-bold md:text-5xl">{title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-[#dfe8dc]">{summary}</p>
        </div>
      </section>
      <section className="page-enter mx-auto grid max-w-7xl gap-5 px-5 py-6 lg:grid-cols-[290px_1fr] lg:px-8">
        <Sidebar active={active} />
        <div className="min-w-0">{children}</div>
      </section>
      <Footer />
    </main>
  );
}
