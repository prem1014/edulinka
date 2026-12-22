import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { LayoutDashboard, LogOut, Menu, X } from 'lucide-react'
import ApiConfig from '../../Services/api.config'
import { validateToken } from '../../Services/auth/auth.service'
import { authenticationReqCompleted, authenticationReqFailed } from '../../store/actions/auth/auth.actions'
import routesConfig from '../Routes/routes.config'
import RMFooter from './Footer/Footer.component'

const getUserInitials = (user?: string) => {
  if (!user) return 'EL'
  const parts = user.split(' ')
  return `${parts[0]?.charAt(0) || ''}${parts[1]?.charAt(0) || ''}`.toUpperCase()
}

const linkClass = ({ isActive }: any) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  }`

const AppNavbar = () => {
  const authState = useSelector((state: any) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  // Footer and the public nav wrapper are not needed inside the dashboard shell
  const isDashboard = location.pathname.startsWith('/dashboard')

  const visibleLinks = (align: string) =>
    routesConfig.filter((it: any) =>
      authState?.isAuthenticated ? !it.hideIfLoggedIn && it.align === align : it.align === align && !it.hidden,
    )

  const logout = (e?: any) => {
    e?.preventDefault()
    setUserMenuOpen(false)
    navigate('/login', { state: 'logout' })
  }

  const verifyToken = async () => {
    if (ApiConfig.getAuthToken()) {
      const resp: any = await validateToken(ApiConfig.getAuthToken())
      if (resp?.success) {
        dispatch(
          authenticationReqCompleted({
            isAuthenticated: resp.success,
            token: resp.token,
            user: {
              name: resp.name,
              role: resp.role,
              userName: resp.userName,
              orgId: resp.orgId,
              orgName: resp.orgName,
            },
          }),
        )
      } else {
        ApiConfig.setAuthToken('')
        dispatch(authenticationReqFailed({ isAuthenticated: false, token: '', user: null }))
        navigate('/login')
      }
    }
  }

  useEffect(() => {
    verifyToken()
  }, [])

  const leftLinks = visibleLinks('left').filter((it: any) => !it.hidden)

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <NavLink to="/" className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 text-lg font-black text-white shadow-sm">
                E
              </span>
              <span className="text-xl font-black tracking-tight text-slate-900">
                Edu<span className="text-brand-600">Linka</span>
              </span>
            </NavLink>
          </div>

          <nav className="hidden items-center gap-1 lg:flex">
            {leftLinks.map((it: any) => (
              <NavLink key={it.path} to={it.path} className={linkClass}>
                {it.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {!authState?.isAuthenticated ? (
              <>
                <NavLink
                  to="/login"
                  className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:inline-flex"
                >
                  Sign in
                </NavLink>
                <NavLink
                  to="/signup"
                  className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700"
                >
                  Get started
                </NavLink>
              </>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
                >
                  {getUserInitials(authState?.user?.name)}
                </button>
                {userMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                    <div className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl">
                      <p className="border-b border-slate-100 px-4 py-3 text-sm font-semibold text-slate-900">
                        {authState?.user?.name}
                        <span className="block text-xs font-normal text-slate-500">
                          {authState?.user?.orgName || authState?.user?.role}
                        </span>
                      </p>
                      <NavLink
                        to="/dashboard"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50"
                      >
                        <LayoutDashboard className="h-4 w-4 text-slate-400" /> Dashboard
                      </NavLink>
                      <button
                        type="button"
                        onClick={(e) => logout(e)}
                        className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-rose-600 transition hover:bg-rose-50"
                      >
                        <LogOut className="h-4 w-4" /> Sign out
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
            <div className="flex flex-col gap-1">
              {leftLinks.map((it: any) => (
                <NavLink key={it.path} to={it.path} className={linkClass} onClick={() => setMenuOpen(false)}>
                  {it.name}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer only on public pages — dashboard has its own full-screen layout */}
      {!isDashboard && <RMFooter />}
    </div>
  )
}

export default AppNavbar
