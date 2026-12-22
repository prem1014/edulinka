import React from 'react'

const RMPlusButton = ({ onClick }: any) => {
  return (
    <button
      type="button"
      onClick={onClick}
      title="Add"
      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-600 transition hover:border-brand-300 hover:bg-brand-50"
    >
      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
      </svg>
    </button>
  )
}

export default RMPlusButton
