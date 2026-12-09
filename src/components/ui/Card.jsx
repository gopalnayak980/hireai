import React from 'react'

/**
 * Reusable Card component for HireAI surfaces (editorial theme)
 *
 * @param {React.ReactNode} children
 * @param {'none' | 'sm' | 'md' | 'lg'} padding - Internal padding
 * @param {boolean} hover - Enable hover lift and border transition
 * @param {'default' | 'elevated' | 'ai'} variant - Surface aesthetic
 * @param {string} className
 * @param {React.ElementType} as - Custom wrapper element
 */
const Card = React.forwardRef(({
  children,
  padding = 'md',
  hover = false,
  variant = 'default',
  className = '',
  as: Component = 'div',
  ...props
}, ref) => {
  const paddingStyles = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  const variantStyles = {
    default: 'bg-white border border-ink/10 text-ink',
    elevated: 'bg-white border border-ink/10 shadow-card-hover text-ink',
    ai: 'bg-accent/5 border border-accent/30 relative overflow-hidden text-ink',
  }

  const hoverStyles = hover
    ? 'hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-card-hover transition-all duration-200 ease-out cursor-pointer'
    : 'transition-colors duration-200'

  return (
    <Component
      ref={ref}
      className={`rounded-xl ${variantStyles[variant] || variantStyles.default} ${paddingStyles[padding] || paddingStyles.md} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
})

Card.displayName = 'Card'

export default Card
