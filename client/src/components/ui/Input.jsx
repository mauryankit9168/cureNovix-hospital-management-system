import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Input({
  label,
  error,
  className = "",
  required = false,
  ...props
}) {
    const [showPassword, setShowPassword] = useState(false);

        const inputType =
        props.type === "password"
            ? showPassword
            ? "text"
            : "password"
            : props.type;
  return (
    <div className="mb-4">
      {/* Label */}
      {label && (
        <label className="mb-2 block font-medium text-slate-700">
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
      )}

      {/* Input */}
     <div className="relative">

        <input
            {...props}
            type={inputType}
            className={`w-full rounded-xl border border-slate-300 px-4 py-3 pr-12 outline-none transition-all duration-200
            focus:border-[#1E4F8F]
            focus:ring-2
            focus:ring-blue-100
            ${error ? "border-red-500" : ""}
            ${className}`}
        />

        {props.type === "password" && (
            <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#1E4F8F]"
            >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
        )}

        </div>

      {/* Error */}
      {error && (
        <p className="mt-1 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;