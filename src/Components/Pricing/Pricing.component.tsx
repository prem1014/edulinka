import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Minus, ArrowRight } from 'lucide-react'
import MSOffering from '../Shared/Offering/Offering.component'

const comparisonRows = [
    { feature: 'Student and staff management', free: true, monthly: true, yearly: true },
    { feature: 'Attendance tracking', free: true, monthly: true, yearly: true },
    { feature: 'Teacher–student communication tools', free: true, monthly: true, yearly: true },
    { feature: 'Simplified metrics dashboard', free: true, monthly: true, yearly: true },
    { feature: 'Priority support', free: false, monthly: false, yearly: true },
    { feature: 'Yearly pricing discount', free: false, monthly: false, yearly: true },
]

const faqs = [
    {
        question: 'Is there really a free period?',
        answer: 'Yes. Every new organization gets the full feature set free for 3 months, with no charges and no card required.',
    },
    {
        question: 'How is the monthly plan billed?',
        answer: 'The monthly plan is billed at ₹20 per active student per month, and you can cancel or upgrade at any time.',
    },
    {
        question: 'What does the yearly discount include?',
        answer: 'The yearly plan applies a 20% discount per active student and includes priority support for your institution.',
    },
    {
        question: 'Can we switch plans later?',
        answer: 'You can move between the monthly and yearly plans whenever your institutional needs change.',
    },
]

const MSPricing = () => {
    const navigate = useNavigate()

    const navigateTo = (e: any, to: string) => {
        e.preventDefault()
        navigate(to)
    }

    const renderCell = (value: boolean) =>
        value ? (
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <Check className="h-4 w-4" />
            </span>
        ) : (
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <Minus className="h-4 w-4" />
            </span>
        )

    return (
        <div className="py-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <h2 className="text-center text-4xl font-bold tracking-tight text-slate-900">Pricing</h2>
                <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-slate-600">
                    Simple, student-based pricing that scales with your institution. Start free, then pick the plan that fits
                    your school.
                </p>

                <div className="mt-10">
                    <MSOffering />
                </div>

                {/* Comparison */}
                <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                    <h3 className="text-2xl font-bold tracking-tight text-slate-900">Compare plans</h3>
                    <div className="mt-6 overflow-x-auto">
                        <table className="w-full min-w-[600px] border-collapse text-sm">
                            <thead>
                                <tr className="border-b border-slate-200 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    <th className="px-4 py-3">Feature</th>
                                    <th className="px-4 py-3 text-center">Free Service</th>
                                    <th className="px-4 py-3 text-center">Monthly Plan</th>
                                    <th className="px-4 py-3 text-center">Yearly Plan</th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparisonRows.map((row) => (
                                    <tr key={row.feature} className="border-b border-slate-100">
                                        <td className="px-4 py-3 font-medium text-slate-700">{row.feature}</td>
                                        <td className="px-4 py-3 text-center">{renderCell(row.free)}</td>
                                        <td className="px-4 py-3 text-center">{renderCell(row.monthly)}</td>
                                        <td className="px-4 py-3 text-center">{renderCell(row.yearly)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* FAQ */}
                <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-100 p-6 sm:p-10">
                    <h3 className="text-2xl font-bold tracking-tight text-slate-900">Frequently asked questions</h3>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        {faqs.map((faq) => (
                            <div key={faq.question} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                                <h4 className="text-sm font-bold text-slate-900">{faq.question}</h4>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-10 rounded-2xl bg-gradient-to-r from-brand-600 to-accent-500 p-8 text-center sm:p-12">
                    <h3 className="text-2xl font-bold tracking-tight text-white">Start with three free months</h3>
                    <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-white/90">
                        Register your organization and explore every EduLinka feature before choosing a plan.
                    </p>
                    <a
                        href="#"
                        onClick={(event) => navigateTo(event, '/school-registration')}
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow-xs transition hover:bg-brand-50"
                    >
                        Register your school
                        <ArrowRight className="h-4 w-4" />
                    </a>
                </div>
            </div>
        </div>
    )
}

export default MSPricing
