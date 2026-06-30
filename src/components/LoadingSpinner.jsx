
/**
 * Reusable animated SVG spinner styled with Tailwind.
 * @param {{ size?: "sm" | "md" | "lg" }} props
 */
const LoadingSpinner = ({ size = "md" }) => {
  const sizeClasses = {
    sm: "h-5 w-5 border-2",
    md: "h-10 w-10 border-3",
    lg: "h-16 w-16 border-4",
  };

  return (
    <div className="flex items-center justify-center">
      <div
        className={`${
          sizeClasses[size] || sizeClasses.md
        } animate-spin rounded-full border-slate-700 border-t-emerald-500`}
        role="status"
        aria-label="loading"
      >
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
