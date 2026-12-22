import React from 'react'
import { CheckCircle2 } from 'lucide-react'

const offerings = [
  {
    title: 'Feature-Rich Solutions',
    text: 'From admissions and attendance to examinations and report cards, EduLinka covers all aspects of school management.',
  },
  {
    title: 'Continuous Improvement',
    text: 'We are committed to evolving our software based on user feedback and the latest educational trends, ensuring that you always have access to the best tools.',
  },
  {
    title: 'User-Centric Design',
    text: 'Our platform is designed with the user in mind, making it easy for administrators, teachers, and students to navigate and utilize its features.',
  },
  {
    title: 'Dedicated Support',
    text: 'Our team is here to assist you every step of the way, providing support and training to ensure a smooth implementation.',
  },
]

const AboutUs = () => {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900">About Us</h2>
          <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-brand-500" />
          <p className="mt-6 text-sm leading-relaxed text-slate-600">
            At EduLinka, we are dedicated to transforming the way educational institutions manage their operations. Our innovative
            school management software is designed to streamline processes, enhance communication, and improve the overall
            experience for schools, colleges, and other educational centers.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-100 p-6 sm:p-10">
          <h3 className="text-xl font-bold tracking-tight text-slate-900">Our Mission</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Our mission is to provide a comprehensive and user-friendly platform that empowers educational institutions to operate
            more efficiently. We aim to simplify administrative tasks, allowing educators to focus on what truly matters—teaching
            and student success.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h3 className="text-xl font-bold tracking-tight text-slate-900">What We Offer</h3>
          <ul className="mt-4 space-y-4">
            {offerings.map((item) => (
              <li key={item.title} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>
                  <strong className="font-semibold text-slate-900">{item.title}:</strong> {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-100 p-6 sm:p-10">
          <h3 className="text-xl font-bold tracking-tight text-slate-900">Our Vision</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            We envision a future where educational institutions are equipped with the technology they need to thrive. EduLinka
            aims to be at the forefront of this transformation, setting new standards for school management systems.
          </p>
          <p className="mt-4 text-sm font-medium leading-relaxed text-slate-700">
            Join us on this journey to enhance educational experiences and improve institutional efficiency with EduLinka!
          </p>
        </div>
      </div>
    </div>
  )
}

export default AboutUs
