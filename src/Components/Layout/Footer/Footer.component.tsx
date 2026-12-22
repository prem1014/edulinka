import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import APPConstant from '../../../data/constant.json'

const quickLinks = [
  { path: '/', name: 'Home' },
  { path: '/pricing', name: 'Pricing' },
  { path: '/jobs', name: 'Jobs' },
  { path: '/aboutus', name: 'About us' },
]

const RMFooter = () => {
  const authState = useSelector((state: any) => state.auth)

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-lg font-black text-white">
              E
            </span>
            <span className="text-xl font-black tracking-tight text-white">
              Edu<span className="text-brand-400">Linka</span>
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
            A modern school management platform for admissions, attendance, fees, exams, results and communication —
            built for administrators, teachers, staff, students and parents.
          </p>
        </div>

        <div>
          <h6 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Explore</h6>
          <ul className="mt-4 space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.path}>
                <NavLink to={link.path} className="text-sm text-slate-300 transition hover:text-white">
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h6 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Account</h6>
          <ul className="mt-4 space-y-2.5">
            {authState?.isAuthenticated ? (
              <li>
                <NavLink to="/dashboard" className="text-sm text-slate-300 transition hover:text-white">
                  Dashboard
                </NavLink>
              </li>
            ) : (
              <>
                <li>
                  <NavLink to="/login" className="text-sm text-slate-300 transition hover:text-white">
                    Sign in
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/signup" className="text-sm text-slate-300 transition hover:text-white">
                    Create account
                  </NavLink>
                </li>
              </>
            )}
            {APPConstant?.EBMWALA !== 'YES' && (
              <li>
                <NavLink to="/school-registration" className="text-sm text-slate-300 transition hover:text-white">
                  Free school registration
                </NavLink>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-slate-500 sm:flex-row">
          <span>© {new Date().getFullYear()} EduLinka. All rights reserved.</span>
          <span>School management, simplified.</span>
        </div>
      </div>
    </footer>
  )
}

export default RMFooter
