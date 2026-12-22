import React from 'react'

interface ButtonProps {
  text?: string
  className?: string
  onClick?: (e: any) => void
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  style?: any
  children?: any
}

const resolveVariant = (className: string = '') => {
  const tokens = className.toLowerCase()
  if (tokens.includes('danger') || tokens.includes('delete')) {
    return 'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-200'
  }
  if (tokens.includes('secondary') || tokens.includes('outline') || tokens.includes('light')) {
    return 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus-visible:ring-slate-200'
  }
  if (tokens.includes('success')) {
    return 'bg-emerald-600 text-white hover:bg-emerald-700 focus-visible:ring-emerald-200'
  }
  return 'bg-brand-600 text-white hover:bg-brand-700 focus-visible:ring-brand-200'
}

const MSButton: React.FC<ButtonProps> = (props) => {
  const { text, className = '', onClick, disabled, type, style, children } = props
  const variant = resolveVariant(className)
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold shadow-xs transition outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 ${variant} ${className.replace(/btn(-\w+)?/g, '').trim()}`}
      onClick={onClick}
      disabled={disabled}
      type={type ? type : 'button'}
      style={style}
    >
      {children} {text}
    </button>
  )
}

export default MSButton
