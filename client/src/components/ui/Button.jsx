function Button({
  children,
  type = "button",
  onClick,
  loading = false,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={`w-full rounded-xl bg-[#1E4F8F] px-4 py-3 font-semibold text-white
      transition-all duration-200
      hover:bg-[#163B6B]
      disabled:cursor-not-allowed
      disabled:opacity-70
      ${className}`}
    >
      {loading ? (
        <div className="flex items-center justify-center gap-2">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
            Signing In...
        </div>
        ) : (
        children
        )}
    </button>
  );
}

export default Button;