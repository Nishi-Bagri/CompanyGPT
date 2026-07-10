import { useState } from "react";
import { HiOutlineEye, HiOutlineEyeSlash } from "react-icons/hi2";

function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  required = false,
  leftIcon,
  showPasswordToggle = false,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    showPasswordToggle && showPassword
      ? "text"
      : type;

  return (
    <div>
      {label && (
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          {label}
        </label>
      )}

      <div className="relative">
        {/* Left Icon */}
        {leftIcon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
            {leftIcon}
          </div>
        )}

        <input
          type={inputType}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={`
            w-full
            ${leftIcon ? "pl-12" : "pl-4"}
            ${showPasswordToggle ? "pr-12" : "pr-4"}
            py-3
            rounded-xl
            border
            border-slate-200
            bg-slate-50
            focus:bg-white
            outline-none
            focus:ring-2
            focus:ring-blue-500
            transition
          `}
        />

        {/* Password Toggle */}
        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
          >
            {showPassword ? (
              <HiOutlineEyeSlash />
            ) : (
              <HiOutlineEye />
            )}
          </button>
        )}
      </div>
    </div>
  );
}

export default Input;