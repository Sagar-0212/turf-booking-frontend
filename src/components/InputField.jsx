
/**
 * Reusable form input component.
 * 
 * @param {{
 *  label: string,
 *  type?: string,
 *  name: string,
 *  value: string,
 *  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
 *  placeholder?: string,
 *  error?: string,
 *  required?: boolean
 * }} props
 */
const InputField = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  ...props
}) => {
  return (
    <div className="mb-4 text-left w-full">
      {label && (
        <label htmlFor={name} className="block text-sm font-semibold text-slate-300 mb-1.5">
          {label} {required && <span className="text-emerald-400 font-bold">*</span>}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-2.5 rounded-lg bg-slate-950/60 border text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all duration-200 ${
          error
            ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20"
            : "border-slate-800 hover:border-slate-700 focus:border-emerald-500 focus:ring-emerald-500/25"
        }`}
        {...props}
      />
      {error && (
        <span className="mt-1 block text-xs text-red-400 font-medium leading-none animate-pulse">
          {error}
        </span>
      )}
    </div>
  );
};

export default InputField;
