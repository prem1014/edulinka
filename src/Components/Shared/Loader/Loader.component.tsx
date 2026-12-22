import React from 'react'

const RMLoader = () => {
  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-slate-900/30 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-white/95 px-10 py-8 shadow-2xl">
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />
        <span className="text-sm font-semibold text-slate-600">Loading…</span>
      </div>
    </div>
  )
}

export default RMLoader
