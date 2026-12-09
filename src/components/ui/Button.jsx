import React from 'react'

/**
 * Reusable Button component for HireAI (editorial theme)
 *
 * @param {'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'ai'} variant - Visual appearance
 * @param {'sm' | 'md' | 'lg'} size - Button size
 * @param {boolean} isLoading - Loading state with spinner
 * @param {boolean} disabled - Disabled state
 * @param {React.ReactNode} leftIcon - Leading icon component
 * @param {React.ReactNode} rightIcon - Trailing icon component
 * @param {string} className - Additional CSS classes
 */
const Button = React.forwardRef(({
  children,
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  className = '',
  type = 'button',
  ...props
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors duration-200 ease-out select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none'

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs rounded-md gap-1.5 min-h-[32px]',
    md: 'px-4 py-2.5 text-sm rounded-md gap-2 min-h-[42px]',
    lg: 'px-6 py-3.5 text-base rounded-md gap-2.5 min-h-[48px]',
  }

  const variantStyles = {
    primary: 'bg-ink text-paper hover:bg-accent hover:text-ink',
    secondary: 'bg-white text-ink border border-ink/15 hover:border-ink/40',
    outline: 'bg-transparent text-ink border border-ink/30 hover:bg-ink hover:text-paper',
    ghost: 'bg-transparent text-ink/70 hover:text-ink hover:bg-ink/5',
    danger: 'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500',
    ai: 'bg-accent text-ink hover:bg-ink hover:text-paper',
  }

  const isDisabled = disabled || isLoading

  const componentProps = Component === 'button'
    ? { type, disabled: isDisabled }
    : { 'aria-disabled': isDisabled || undefined }

  return (
    <Component
      ref={ref}
      {...componentProps}
      aria-busy={isLoading || undefined}
      className={`${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.primary} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <svg
            className="animate-spin -ml-0.5 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>Loading...</span>
        </>
      ) : (
        <>
          {leftIcon && <span className="inline-flex shrink-0 items-center justify-center">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="inline-flex shrink-0 items-center justify-center">{rightIcon}</span>}
        </>
      )}
    </Component>
  )
})

Button.displayName = 'Button'

export default Button
