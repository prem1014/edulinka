import React, { useMemo, useState } from 'react'

interface Column {
  key: string
  name: string
  width?: number | string
  formatter?: (row: any, rowIndex?: number) => React.ReactNode
}

/**
 * Tailwind replacement for react-data-grid. Keeps the legacy props contract:
 * rows, cols (key/name/formatter), title, onRowClick, customRef, style.
 */
const RMDataGrid = (props: any) => {
  const { rows = [], cols = [], title, onRowClick, customRef, style, emptyMessage } = props
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 } | null>(null)

  const sortedRows = useMemo(() => {
    if (!sort) return rows
    const copy = [...rows]
    copy.sort((a: any, b: any) => {
      const av = String(a[sort.key] ?? '')
      const bv = String(b[sort.key] ?? '')
      return av.localeCompare(bv, undefined, { numeric: true }) * sort.dir
    })
    return copy
  }, [rows, sort])

  const toggleSort = (key: string) => setSort((prev) =>
    prev?.key === key ? { key, dir: prev.dir === 1 ? -1 : 1 } : { key, dir: 1 },
  )

  const getValue = (row: any, col: Column) => {
    if (col.formatter) return col.formatter(row)
    const value = col.key.split('.').reduce((acc: any, part: string) => acc?.[part], row)
    if (value === null || value === undefined) return '—'
    return value
  }

  return (
    <div ref={customRef} style={style} className="w-full">
      {title && (
        <h4 className="mb-4 text-center text-lg font-semibold tracking-tight text-slate-900">{title}</h4>
      )}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                {cols.map((col: Column) => (
                  <th
                    key={col.key}
                    scope="col"
                    style={col.width ? { width: col.width } : undefined}
                    onClick={() => toggleSort(col.key)}
                    className="cursor-pointer whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 transition hover:text-brand-600"
                  >
                    <span className="inline-flex items-center gap-1">
                      {col.name}
                      {sort?.key === col.key && (
                        <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d={sort.dir === 1 ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'} />
                        </svg>
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedRows.map((row: any, rowIndex: number) => (
                <tr
                  key={rowIndex}
                  onClick={onRowClick ? () => onRowClick(row, rowIndex) : undefined}
                  className={`${onRowClick ? 'cursor-pointer' : ''} transition hover:bg-brand-50/40`}
                >
                  {cols.map((col: Column) => (
                    <td key={col.key} className="whitespace-nowrap px-4 py-3 text-slate-700">
                      {getValue(row, col)}
                    </td>
                  ))}
                </tr>
              ))}
              {sortedRows.length === 0 && (
                <tr>
                  <td colSpan={cols.length} className="px-4 py-10 text-center text-sm text-slate-400">
                    {emptyMessage || 'No records found.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default RMDataGrid
