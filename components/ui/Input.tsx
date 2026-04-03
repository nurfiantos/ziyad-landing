export default function Input({
  label,
  type,
  value,
  onChange,
  placeholder,
}: any) {
  return (
    <div>
      <label className="text-sm">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full mt-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}
