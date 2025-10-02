import React, { useId, useState } from "react";

interface InputFieldProps {
  id?: string;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  type?: "text" | "password";
  size?: "sm" | "md" | "lg";
  variant?: "filled" | "outlined" | "ghost";
  value?: string;
  onChange?: (value: string) => void;
}

export const InputField: React.FC<InputFieldProps> = ({
  id,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  type = "text",
  size = "md",
  variant = "outlined",
  value,
  onChange,
}) => {
  const autoId = useId();
  const inputId = id || autoId;
  const [showPassword, setShowPassword] = useState(false);

  const inputType = type === "password" && !showPassword ? "password" : "text";

  // Size styles
  const sizeClasses = {
    sm: "px-2 py-1 text-sm",
    md: "px-3 py-2 text-base",
    lg: "px-4 py-3 text-lg",
  }[size];

  // Variant styles
  const variantClasses = {
    filled: "bg-gray-100 border border-transparent focus:bg-white",
    outlined: "border border-gray-300 focus:border-blue-500",
    ghost: "border-b border-gray-300 focus:border-blue-500 rounded-none",
  }[variant];

  return (
    <div className="flex flex-col w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1 font-medium"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        <input
          id={inputId}
          type={inputType}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={invalid}
          aria-describedby={
            invalid && errorMessage
              ? `${inputId}-error`
              : helperText
              ? `${inputId}-helper`
              : undefined
          }
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className={`w-full rounded-md focus:outline-none ${sizeClasses} ${variantClasses} ${
            disabled ? "bg-gray-200 cursor-not-allowed" : ""
          } ${invalid ? "border-red-500" : ""}`}
        />

        {value && !disabled && (
          <button
            type="button"
            aria-label="Clear input"
            onClick={() => onChange?.("")}
            className="absolute right-2 text-gray-500 hover:text-gray-700"
          >
            ×
          </button>
        )}

        {type === "password" && !disabled && (
          <button
            type="button"
            aria-label="Toggle password visibility"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-8 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}
      </div>

      {helperText && !invalid && (
        <p id={`${inputId}-helper`} className="text-sm text-gray-500 mt-1">
          {helperText}
        </p>
      )}

      {invalid && errorMessage && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="text-sm text-red-600 mt-1"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
};
