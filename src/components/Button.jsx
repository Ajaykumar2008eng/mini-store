const variants = {
  primary: "bg-teal-700 text-white border-teal-700 hover:bg-teal-800",
  outline: "bg-white text-slate-700 border-slate-300 hover:bg-slate-100",
  danger: "bg-white text-red-600 border-red-200 hover:bg-red-50",
};

export default function Button({
  variant = "primary",
  className = "",
  type = "button",
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2 font-sans text-sm font-semibold shadow-sm transition-all duration-200 hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
