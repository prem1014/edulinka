import React from 'react'
import { useNavigate } from 'react-router-dom'

const RMBackButton = (props: any) => {
  const { className = '', onClick, style, text = 'Go Back' } = props
  const navigate = useNavigate()
  const handleClick = (e: any) => {
    if (onClick) {
      onClick(e)
      return
    }
    navigate(-1)
  }
  return (
    <div className={`mb-4 ${className}`} style={style}>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7 7-7m-7 7h17" />
        </svg>
        {text}
      </button>
    </div>
  )
}

export default RMBackButton
