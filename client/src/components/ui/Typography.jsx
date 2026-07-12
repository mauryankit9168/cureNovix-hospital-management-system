const variants = {
  h1: "text-4xl font-bold text-slate-800",
  h2: "text-3xl font-semibold text-slate-800",
  h3: "text-2xl font-semibold text-slate-700",

  body: "text-base text-slate-600",

  small: "text-sm text-slate-500",

  caption: "text-xs text-slate-400",
};

function Typography({
  variant = "body",
  children,
  className = "",
}) {
  return (
    <p className={`${variants[variant]} ${className}`}>
      {children}
    </p>
  );
}

export default Typography;