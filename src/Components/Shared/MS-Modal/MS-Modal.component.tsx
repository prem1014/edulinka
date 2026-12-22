import React from 'react'
import MSLoader from '../MS-Loader/MS-Loader.component'

/**
 * Tailwind modal. Legacy props: modalBody (renders children), confirmation
 * (yes/no prompt), message + loader, title, close, ok, cancel, width.
 */
const MSModal: React.FC<any> = (props: any) => {
  const { confirmation, modalBody, message, title, close, ok, cancel, width, children } = props
  if (!modalBody && !confirmation && !message) return null

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
        style={width ? { maxWidth: width } : undefined}
      >
        {modalBody && (
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h5 className="text-base font-semibold text-slate-900">{title}</h5>
            <button
              type="button"
              onClick={close}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              aria-label="Close"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
        <div className="px-6 py-5">
          {!confirmation && !modalBody && (
            <div className="flex flex-col items-center gap-4 py-6">
              <MSLoader />
              {message && <h6 className="text-center text-sm font-medium text-slate-600">{message}</h6>}
            </div>
          )}
          {modalBody && <div>{children}</div>}
          {confirmation && (
            <div className="space-y-5">
              <h5 className="text-center text-base font-semibold text-slate-900">{confirmation}</h5>
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={ok}
                  className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={cancel}
                  className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50"
                >
                  No
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MSModal
