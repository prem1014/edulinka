import React from 'react'

const MSLoader: React.FC<any> = () => {
  return (
    <div className="flex items-center gap-1.5">
      {['bg-brand-500', 'bg-accent-500', 'bg-emerald-500', 'bg-amber-500', 'bg-sky-500'].map((color, i) => (
        <span
          key={i}
          className={`h-2.5 w-2.5 animate-bounce rounded-full ${color}`}
          style={{ animationDelay: `${i * 120}ms` }}
        />
      ))}
    </div>
  )
}

export default MSLoader
