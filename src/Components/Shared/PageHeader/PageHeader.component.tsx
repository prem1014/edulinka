import React from 'react'

/**
 * Header row used by attendance/result style screens.
 * cols: [{ name, className }] where className maps bootstrap col spans.
 */
const SPAN_CLASSES: Record<string, string> = {
  '1': 'col-span-1', '2': 'col-span-2', '3': 'col-span-3', '4': 'col-span-4',
  '5': 'col-span-5', '6': 'col-span-6', '7': 'col-span-7', '8': 'col-span-8',
  '9': 'col-span-9', '10': 'col-span-10', '11': 'col-span-11', '12': 'col-span-12',
}

const PageHeader: React.FC<any> = ({ cols }) => {
  const toSpanClass = (className: string = '') => {
    const match = className.match(/col-(?:lg-|md-|sm-)?(\d+)/)
    return SPAN_CLASSES[match ? match[1] : '3'] || 'col-span-3'
  }
  return (
    <div className="grid grid-cols-12 gap-3 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-100">
      {cols.map((col: any, index: number) => (
        <div className={toSpanClass(col.className)} key={index}>
          <span>{col.name}</span>
        </div>
      ))}
    </div>
  )
}

export default PageHeader
