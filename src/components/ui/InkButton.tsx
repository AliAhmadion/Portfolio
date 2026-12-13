import { ArrowUpLeft } from 'lucide-react'

type InkButtonProps = {
  label: string
  href?: string
  onClick?: () => void
  variant?: 'light' | 'dark'
  className?: string
  download?: boolean
}

export function InkButton({
  label,
  href,
  onClick,
  variant = 'light',
  className = '',
  download,
}: InkButtonProps) {
  const variantClass = variant === 'dark' ? 'ea-ink-btn--dark' : ''

  const inner = (
    <>
      <span className="ea-ink-btn__flood" aria-hidden="true" />
      <span className="relative z-10 text-sm font-bold tracking-tight">{label}</span>
      <span className="ea-ink-btn__disc" aria-hidden="true">
        <ArrowUpLeft className="ea-ink-btn__arrow-main h-4 w-4" />
        <ArrowUpLeft className="ea-ink-btn__arrow-alt h-4 w-4" />
      </span>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        download={download}
        onClick={onClick}
        data-cursor-mode="link"
        className={`ea-ink-btn ${variantClass} ${className}`}
      >
        {inner}
      </a>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      data-cursor-mode="link"
      className={`ea-ink-btn ${variantClass} ${className}`}
    >
      {inner}
    </button>
  )
}