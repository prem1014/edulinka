import React from 'react'

interface CardProps {
  children?: any
  bgColor?: string
  style?: any
  onClick?: (e: any) => void
  className?: string
  title?: string
}

/**
 * Modern surface card. Accepts legacy `bgColor` (CSS background value) so
 * existing callers keep working, including gradient strings.
 */
const MSCard: React.FC<CardProps> = ({ children, bgColor, style, onClick, className = '' }) => {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition ${onClick ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-md' : ''} ${className}`}
      style={{ background: bgColor ? bgColor : undefined, ...style }}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export default MSCard
