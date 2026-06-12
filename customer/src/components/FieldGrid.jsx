export default function FieldGrid({ fields }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {fields.map((field) => (
        <label className="block" key={field}>
          <span className="text-sm font-semibold text-[#2B5748]">{field}</span>
          <div className="mt-2 rounded border border-[#2B5748]/15 bg-[#f4f7f1] px-3 py-3 text-sm text-[#618764]">
            Enter {field.toLowerCase()}
          </div>
        </label>
      ))}
    </div>
  );
}
