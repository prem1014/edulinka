import React from 'react'

/**
 * Generic sidebar shell. The dashboard passes its nav as children.
 * Mobile rendering is handled by the dashboard layout itself.
 */
const AppSideNavBar = (props: any) => {
  return (
    <aside className="hidden lg:block">
      {/* Fixed sidebar — stays anchored top-to-bottom while content scrolls */}
      <div className="fixed inset-y-0 left-0 z-20 flex w-64 flex-col border-r border-slate-200 bg-white shadow-sm">
        <div className="flex-1 overflow-y-auto px-3 py-4">{props.children}</div>
      </div>
      {/* Invisible spacer so the flex row in Dashboard doesn't collapse */}
      <div className="w-64 shrink-0" />
    </aside>
  )
}

export default AppSideNavBar
