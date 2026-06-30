import LoadingSpinner from "./LoadingSpinner";

/**
 * Reusable action button component.
 * 
 * @param {{
 *  children: React.ReactNode,
 *  type?: "button" | "submit" | "reset",
 *  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void,
 *  disabled?: boolean,
 *  loading?: boolean,
 *  variant?: "primary" | "secondary" | "danger",
 *  fullWidth?: boolean
 * }} props
 */
const Button = ({
  children,
  type = "button",
  onClick,
  disabled = false,
  loading = false,
  variant = "primary",
  fullWidth = true,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 select-none cursor-pointer";

  const variantClasses = {
    primary:
      "bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white shadow-lg shadow-emerald-900/30 focus:ring-emerald-500 disabled:bg-emerald-800/40 disabled:text-emerald-300/60 disabled:cursor-not-allowed disabled:scale-100",
    secondary:
      "bg-slate-800 hover:bg-slate-700 active:scale-[0.98] text-slate-200 border border-slate-700/80 focus:ring-slate-600 disabled:bg-slate-900 disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100",
    danger:
      "bg-red-600 hover:bg-red-500 active:scale-[0.98] text-white shadow-lg shadow-red-900/30 focus:ring-red-500 disabled:bg-red-800/40 disabled:cursor-not-allowed disabled:scale-100",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${
        fullWidth ? "w-full" : ""
      }`}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <LoadingSpinner size="sm" />
          <span>Please wait...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
