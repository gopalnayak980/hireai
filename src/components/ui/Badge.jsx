import React from 'react'

/**
 * Reusable Badge component for status, tags, and AI indicators (editorial theme)
 *
 * @param {'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'ai' | 'primary'} variant
 * @param {'sm' | 'md'} size
 * @param {boolean} dot - Render an indicator dot
 * @param {React.ReactNode} icon - Optional leading icon
 * @param {string} className
 */
const Badge = ({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  icon = null,
  className = '',
  ...props
}) => {
  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[10px] font-medium gap-1.5',
    md: 'px-2.5 py-1 text-[11px] font-medium gap-1.5',
  }

  const variantStyles = {
    primary: 'bg-accent/10 text-primary-700 border border-accent/30',
    success: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
    warning: 'bg-amber-50 text-amber-800 border border-amber-200',
    danger: 'bg-rose-50 text-rose-800 border border-rose-200',
    info: 'bg-ink/5 text-ink/75 border border-ink/15',
    neutral: 'bg-ink/5 text-ink/70 border border-ink/10',
    ai: 'bg-ink text-paper border border-ink',
  }

  const dotColors = {
    primary: 'bg-accent',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-rose-500',
    info: 'bg-ink/50',
    neutral: 'bg-ink/40',
    ai: 'bg-accent',
  }

  return (
    <span
      className={`inline-flex items-center rounded-md font-mono uppercase tracking-[0.08em] transition-colors ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.neutral} ${className}`}
      {...props}
    >
      {dot && (
        <span
          className={`h-1.5 w-1.5 rounded-full shrink-0 ${dotColors[variant] || dotColors.neutral}`}
          aria-hidden="true"
        />
      )}
      {icon && <span className="inline-flex shrink-0 items-center justify-center">{icon}</span>}
      <span>{children}</span>
    </span>
  )
}

export default Badge
