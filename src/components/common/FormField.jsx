export default function FormField({ label, error, ...inputProps }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        {...inputProps}
        className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition ${
          error ? 'border-red-400' : 'border-gray-200 focus:border-purple-800'
        }`}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}