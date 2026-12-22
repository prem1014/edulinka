import React, { useState } from 'react'

interface ICarouselItem {
  src: string
  alt: string
  text: string
  info: string
}

interface IMSCarouselProps {
  carouselItems: Array<ICarouselItem>
}

const MSCarousel: React.FC<IMSCarouselProps> = (props: IMSCarouselProps) => {
  const { carouselItems = [] } = props
  const [active, setActive] = useState(0)
  const count = carouselItems.length

  const go = (dir: number) => {
    setActive((prev) => (prev + dir + count) % count)
  }

  return (
    <div className="relative overflow-hidden rounded-2xl bg-slate-900 shadow-lg">
      {carouselItems.map((item, index) => (
        <div key={index} className={index === active ? 'block' : 'hidden'}>
          <img src={item.src} alt={item.alt || ''} className="h-[420px] w-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
          <div className="absolute bottom-0 left-0 max-w-2xl p-8 sm:p-12">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{item.text}</h2>
            <p className="mt-2 text-base font-medium text-slate-200">{item.info}</p>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => go(-1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white backdrop-blur transition hover:bg-white/30"
        aria-label="Previous slide"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white backdrop-blur transition hover:bg-white/30"
        aria-label="Next slide"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="absolute bottom-4 right-6 flex gap-2">
        {carouselItems.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all ${index === active ? 'w-6 bg-white' : 'w-2 bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  )
}

export default MSCarousel
