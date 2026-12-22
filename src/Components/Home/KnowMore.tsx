import React from 'react'
import { CheckCircle2 } from 'lucide-react'

const highlights = [
  {
    title: 'Centralized Management',
    text: 'Manage student attendance, academic records, and school activities all in one place, reducing administrative load and enhancing efficiency.',
  },
  {
    title: 'Parent & Student Portal',
    text: 'Provide access to real-time academic progress, attendance records, and school announcements, keeping everyone involved and informed.',
  },
  {
    title: 'Comprehensive Features',
    text: 'EduLinka offers a wide range of tools to manage everything from admissions and attendance to exams and report cards.',
  },
  {
    title: 'User-Friendly Interface',
    text: 'Designed with ease of use in mind, EduLinka ensures that both staff and students can navigate the system effortlessly.',
  },
  {
    title: 'Customizable Solutions',
    text: 'Tailor the software to meet the specific needs of your institution, ensuring a perfect fit for your unique requirements.',
  },
  {
    title: 'Real-Time Data Access',
    text: 'Get instant access to important information, allowing for timely decision-making and improved communication.',
  },
  {
    title: 'Secure and Reliable',
    text: 'EduLinka prioritizes data security, ensuring that all sensitive information is protected.',
  },
  {
    title: 'Support and Training',
    text: 'Our dedicated support team is always ready to assist you, along with comprehensive training resources to help you get the most out of the software.',
  },
  {
    title: 'Scalability',
    text: "Whether you're a small school or a large educational institution, EduLinka grows with you, adapting to your changing needs.",
  },
  {
    title: 'Cost-Effective',
    text: 'Enjoy a powerful solution at a competitive price, making it accessible for institutions of all sizes.',
  },
]

const KnowMore = () => {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900">
            Why EduLinka school management system software?
          </h2>
          <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-brand-500" />
          <p className="mt-6 text-sm leading-relaxed text-slate-600">
            Edulinka is a comprehensive school automation platform designed to streamline educational management and foster
            seamless communication between administrators, teachers, students, and parents.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-100 p-6 sm:p-10">
          <ul className="space-y-5">
            {highlights.map((item) => (
              <li key={item.title} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>
                  <strong className="font-semibold text-slate-900">{item.title}:</strong> {item.text}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm font-semibold text-slate-900">
            Choose EduLinka for a seamless school management experience!
          </p>
        </div>
      </div>
    </div>
  )
}

export default KnowMore
