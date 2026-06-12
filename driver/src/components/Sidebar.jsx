import Link from "next/link";

import { driverMenuItems } from "./driverMenu";

export default function Sidebar({ active = "/" }) {
  return (
    <aside className="rounded-lg border border-[#2B5748]/15 bg-[#273338] p-4 text-white shadow-xl shadow-[#273338]/10 lg:sticky lg:top-5 lg:self-start">
      <Link className="mb-5 flex items-center gap-3" href="/">
        <span className="grid h-12 w-12 place-items-center rounded bg-[#9CB080] text-lg font-black text-[#273338]">
          DA
        </span>
        <span>
          <span className="block text-lg font-bold">Delivery Agent</span>
          <span className="block text-xs font-semibold uppercase text-[#9CB080]">
            Courier Workspace
          </span>
        </span>
      </Link>

      <nav className="flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-2 lg:overflow-visible lg:pb-0">
        {driverMenuItems.map(([label, href], index) => {
          const isActive = active === href;

          return (
            <a
              className={`menu-pop block min-w-max rounded px-4 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${
                isActive
                  ? "bg-[#9CB080] text-[#273338] shadow-md shadow-[#9CB080]/20"
                  : "border border-white/10 bg-white/5 text-[#dfe8dc] hover:border-[#9CB080]/60 hover:bg-[#618764]/35"
              }`}
              href={href}
              key={label}
              style={{ animationDelay: `${index * 30}ms` }}
            >
              {label}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
