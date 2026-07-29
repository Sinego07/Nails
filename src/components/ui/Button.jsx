import { Link } from 'react-router-dom'

const VARIANTS = {
  primaire: 'bg-or text-blanc hover:bg-or-fonce',
  secondaire:
    'border border-noir text-noir bg-transparent hover:bg-noir hover:text-blanc',
  texte:
    'text-or bg-transparent px-0 min-h-0 hover:underline underline-offset-4',
}

const BASE =
  'inline-flex items-center justify-center px-6 py-3 text-sm uppercase tracking-titre font-medium ' +
  'transition-colors duration-200 rounded-none min-h-[48px] ' +
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-offset-2 ' +
  'disabled:opacity-50 disabled:pointer-events-none'

function Button({
  variant = 'primaire',
  as = 'button',
  to,
  href,
  fullWidth = false,
  children,
  onClick,
  disabled = false,
  type = 'button',
  external = false,
  className = '',
  ...rest
}) {
  const classes = [
    BASE,
    VARIANTS[variant] ?? VARIANTS.primaire,
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (as === 'link') {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {children}
      </Link>
    )
  }

  if (as === 'a') {
    const externalProps = external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {}
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...externalProps}
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
