import React, { useId } from 'react'

/**
 * Reusable accessible Select dropdown component for HireAI (editorial theme)
 *
 * @param {string} label - Field label
 * @param {Array<string | { value: string | number, label: string, disabled?: boolean }>} options - Select options
 * @param {string} error - Validation error
 * @param {string} helperText - Descriptive helper text
 * @param {string} placeholder - Placeholder / default prompt
 * @param {boolean} disabled - Disabled state
 * @param {boolean} required - Required field indicator
 * @param {string} className - Additional CSS classes
 */
const Select = React.forwardRef(({
  label,
  options = [],
  error,
  helperText,
  placeholder,
  id: customId,
  disabled = false,
  required = false,
  className = '',
  value,
  onChange,
  ...props
}, ref) => {
  const generatedId = useId()
  const selectId = customId || generatedId
  const errorId = `${selectId}-error`
  const helperId = `${selectId}-helper`

  const hasError = Boolean(error)

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-ink/80 mb-1.5"
        >
          {label}
          {required && <span className="text-accent ml-1" aria-hidden="true">*</span>}
        </label>
      )}

      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
          className={`
            w-full appearance-none rounded-md text-sm transition-colors duration-200
            bg-white text-ink
            border ${hasError ? 'border-rose-500 focus:border-rose-600 focus:ring-rose-500/20' : 'border-ink/15 hover:border-ink/30 focus:border-ink focus:ring-accent/25'}
            focus:outline-none focus:ring-2
            disabled:bg-ink/5 disabled:text-ink/40 disabled:border-ink/10 disabled:cursor-not-allowed
            pl-4 pr-10 py-2.5 cursor-pointer
            ${className}
          `}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt, idx) => {
            if (typeof opt === 'string') {
              return (
                <option key={`${opt}-${idx}`} value={opt}>
                  {opt}
                </option>
              )
            }
            return (
              <option key={`${opt.value}-${idx}`} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            )
          })}
        </select>

        {/* Custom chevron indicator */}
        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-ink/40">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {hasError && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-rose-700 font-medium">
          {error}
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

Select.displayName = 'Select'

export default Select
