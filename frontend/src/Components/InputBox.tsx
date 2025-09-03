export function InputBox({ placeholder, onChange, label }) {
  return (
    <div>
      <div className="text-sm font-base text-left py-2">{label}</div>
      <input
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-2 py-2 border rounded border-slate-200"
      ></input>
    </div>
  );
}
