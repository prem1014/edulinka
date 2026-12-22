import React from 'react'
import { CheckCircle2 } from 'lucide-react'

const plans = [
  {
    name: 'Free Service',
    tagline: '3 months, no cost',
    highlight: 'Explore EduLinka essentials at zero cost — perfect for small schools or first-time automation.',
    features: [
      'Full student and staff management',
      'Attendance tracking',
      'Teacher–student communication tools',
      'Simplified metrics dashboard',
      '24/7 support',
    ],
    ideal: 'Schools testing the platform before committing.',
    pricing: 'No charges',
  },
  {
    name: 'Monthly Plan',
    tagline: 'Flexible, cancel anytime',
    highlight: 'All essential features to streamline school operations with the freedom to upgrade or cancel anytime.',
    features: [
      'Full student and staff management',
      'Attendance tracking',
      'Teacher–student communication tools',
      'Simplified metrics dashboard',
      '24/7 support',
    ],
    ideal: 'Schools that prefer short-term commitments.',
    pricing: '₹20 per student / month',
    featured: true,
  },
  {
    name: 'Yearly Plan',
    tagline: 'Best long-term value',
    highlight: 'Unlock the full potential of EduLinka with uninterrupted access to premium features and priority support.',
    features: [
      'Full student and staff management',
      'Attendance tracking',
      'Teacher–student communication tools',
      'Simplified metrics dashboard',
      '24/7 priority support',
    ],
    ideal: 'Institutions committed to long-term automation.',
    pricing: 'Per active student, 20% discount',
  },
]

const MSOffering = () => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
      <h5 className="text-center text-2xl font-bold tracking-tight text-slate-900">
        Affordable pricing for every school
      </h5>
      <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-brand-500" />
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative flex flex-col rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-lg ${
              plan.featured
                ? 'border-brand-200 bg-gradient-to-b from-brand-50 to-white shadow-md'
                : 'border-slate-200 bg-white'
            }`}
          >
            {plan.featured && (
              <span className="absolute -top-3 left-6 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white shadow">
                Most popular
              </span>
            )}
            <h6 className="text-lg font-bold text-slate-900">{plan.name}</h6>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-brand-600">{plan.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{plan.highlight}</p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-500">What's included</p>
            <ul className="mt-3 space-y-2.5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-auto space-y-3 border-t border-slate-100 pt-5">
              <p className="text-xs text-slate-500">
                <span className="font-semibold text-slate-700">Ideal for:</span> {plan.ideal}
              </p>
              <p className="text-sm font-bold text-slate-900">{plan.pricing}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default MSOffering
