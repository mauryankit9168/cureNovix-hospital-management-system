function Checkbox({
  label,
  className = "",
  ...props
}) {
  return (
    <label className={`flex items-center gap-2 cursor-pointer ${className}`}>
      <input
        type="checkbox"
        className="h-4 w-4 rounded border-slate-300 text-[#1E4F8F] focus:ring-[#1E4F8F]"
        {...props}
      />
      <span className="text-sm text-slate-600">
        {label}
      </span>
    </label>
  );
}

export default Checkbox;