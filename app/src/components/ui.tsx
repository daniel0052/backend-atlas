import type { ButtonHTMLAttributes, ReactNode } from 'react'
import type { LevelId } from '../domain/schemas'

type Variant = 'primary' | 'secondary' | 'ghost'

const BUTTON_BASE =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-control border px-4 py-2 text-small font-medium ' +
  'transition-[transform,border-color,background-color,color] duration-150 ease-atlas active:scale-[0.98]'

const BUTTON_VARIANT: Record<Variant, string> = {
  primary: 'border-transparent bg-text text-bg',
  secondary: 'border-border bg-surface text-text hover:border-muted',
  ghost: 'border-transparent bg-transparent text-muted hover:text-text',
}

export function Button({
  variant = 'secondary',
  className = '',
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type={type} className={`${BUTTON_BASE} ${BUTTON_VARIANT[variant]} ${className}`} {...props} />
}

export const FIELD =
  'w-full rounded-control border border-border bg-surface px-3 py-2 text-body text-text ' +
  'transition-colors duration-150 ease-atlas focus:border-here'

export const LABEL = 'mb-1.5 block text-small font-medium'

export const PANEL = 'rounded-card border border-border bg-surface p-5 sm:p-6'

type AlertKind = 'success' | 'warning' | 'danger'

const ALERT: Record<AlertKind, string> = {
  success: 'bg-success-bg text-success-text',
  warning: 'bg-warning-bg text-warning-text',
  danger: 'bg-danger-bg text-danger-text',
}

/** Erros são lidos na hora pelo leitor de tela (alert); o resto, quando der (status). */
export function Alert({ kind, title, children, action }: { kind: AlertKind; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div
      role={kind === 'danger' ? 'alert' : 'status'}
      className={`flex flex-wrap items-center justify-between gap-3 rounded-control px-4 py-3 text-small ${ALERT[kind]}`}
    >
      <p className="m-0">
        <strong className="font-medium">{title}</strong> {children}
      </p>
      {action}
    </div>
  )
}

/** Classes por nível, escritas por extenso para o Tailwind encontrar. */
export const LEVEL_TAG: Record<LevelId, string> = {
  junior: 'bg-junior-bg text-junior-text',
  mid: 'bg-mid-bg text-mid-text',
  senior: 'bg-senior-bg text-senior-text',
}

export const LEVEL_PILL: Record<LevelId, string> = {
  junior: 'border-junior bg-junior-bg text-junior-text',
  mid: 'border-mid bg-mid-bg text-mid-text',
  senior: 'border-senior bg-senior-bg text-senior-text',
}

export function Tag({ className, children }: { className: string; children: ReactNode }) {
  return <span className={`inline-block rounded-pill px-2.5 py-0.5 text-caption ${className}`}>{children}</span>
}

export const TAG_TODO = 'border border-border text-muted'
export const TAG_HERE = 'bg-here-bg text-here-text'

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-text underline decoration-muted underline-offset-2 hover:decoration-text">
      {children}
    </a>
  )
}
