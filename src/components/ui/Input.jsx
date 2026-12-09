import React, { useId } from 'react'

/**
 * Reusable accessible Input component for HireAI (editorial theme)
 *
 * @param {string} label - Input label
 * @param {string} error - Validation error message
 * @param {string} helperText - Descriptive helper text
 * @param {React.ReactNode} leftIcon - Leading icon
 * @param {React.ReactNode} rightIcon - Trailing icon
 * @param {boolean} disabled - Disabled state
 * @param {boolean} required - Required field indicator
 * @param {string} className - Additional CSS classes
 */
const Input = React.forwardRef(({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  id: customId,
  disabled = false,
  required = false,
  className = '',
  type = 'text',
  ...props
}, ref) => {
  const generatedId = useId()
  const inputId = customId || generatedId
  const errorId = `${inputId}-error`
  const helperId = `${inputId}-helper`

  const hasError = Boolean(error)

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-ink/80 mb-1.5"
        >
          {label}
          {required && <span className="text-accent ml-1" aria-hidden="true">*</span>}
        </label>
      )}

      <div className="relative">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-ink/40">
            {leftIcon}
          </div>
        )}

        <input
          ref={ref}
          id={inputId}
          type={type}
          disabled={disabled}
          required={required}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
          className={`
            w-full rounded-md text-sm transition-colors duration-200
            bg-white text-ink placeholder:text-ink/40
            border ${hasError ? 'border-rose-500 focus:border-rose-600 focus:ring-rose-500/20' : 'border-ink/15 hover:border-ink/30 focus:border-ink focus:ring-accent/25'}
            focus:outline-none focus:ring-2
            disabled:bg-ink/5 disabled:text-ink/40 disabled:border-ink/10 disabled:cursor-not-allowed
            ${leftIcon ? 'pl-10' : 'pl-4'}
            ${rightIcon ? 'pr-10' : 'pr-4'}
            py-2.5
            ${className}
          `}
          {...props}
        />

        {rightIcon && (
          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-ink/40">
            {rightIcon}
          </div>
        )}
      </div>

      {hasError && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-rose-700 font-medium flex items-center gap-1">
          <span>{error}</span>
        </p>
      )}

      {!hasError && helperText && (
        <p id={helperId} className="mt-1.5 text-xs text-ink/60">
          {helperText}
        </p>
      )}
    </div>
  )
})

Input.displayName = 'Input'

export default Input
