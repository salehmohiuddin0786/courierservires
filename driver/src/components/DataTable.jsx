export default function DataTable({ rows, columns }) {
  return (
    <div className="overflow-hidden rounded border border-[#2B5748]/15">
      {rows.map((row) => (
        <div className={`grid gap-3 border-b border-[#2B5748]/10 p-4 text-sm transition hover:bg-[#9CB080]/20 last:border-b-0 ${columns}`} key={row.join("-")}>
          {row.map((cell, index) => index === 0 ? <strong key={`${cell}-${index}`}>{cell}</strong> : <span key={`${cell}-${index}`}>{cell}</span>)}
        </div>
      ))}
    </div>
  );
}
