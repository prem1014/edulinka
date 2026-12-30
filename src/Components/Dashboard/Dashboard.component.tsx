import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Outlet, useLocation, NavLink } from 'react-router-dom'
import { Bell, CalendarDays, Coins, GraduationCap, LayoutDashboard, LogOut, Menu, Presentation, School, Search, Users, X } from 'lucide-react'
import AppSideNavBar from '../Layout/SideNavBar'
import DashboardNavbar from './DashboardNavbar'
import AppEnum from '../../app-enums/constant.enum'
import StudentDashboard from './Student/Student.dashboard'
import routesConfig from './Dashboard.routes.config'
import { getStudentDetails } from '../../Services/student/student.service'
import { getStudentsAPICompleted } from '../../store/actions/student/student.actions'
import { getTeachers } from '../../Services/teacher/teacher.service'
import { getTeachersAPICompleted } from '../../store/actions/teacher/teacher.actions'
import { getStaff } from '../../Services/staff/staff.service'
import { onGetStaffAPICompleted } from '../../store/actions/staff/staff.action'
import { getOrg } from '../../Services/org/org.service'
import { getOrgAPICompleted } from '../../store/actions/org/org.actions'
import EventService from '../../Services/event/event.service'
import { getEventsAPICompleted } from '../../store/actions/event/event.actions'
import { getExpense } from '../../Services/expense/expense.service'
import { getExpenseAPICompleted } from '../../store/actions/expense/expense.actions'
import ApiConfig from '../../Services/api.config'
import { useNavigate } from 'react-router-dom'

interface StatConfig {
  label: string
  path: string
  icon: any
  tone: string
}

const StatCard = ({ label, value, path, icon: Icon, tone }: { label: string; value: any; path: string; icon: any; tone: string }) => (
  <NavLink
    to={path}
    className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
  >
    <div className="flex items-start justify-between">
      <span className={`grid h-11 w-11 place-items-center rounded-xl ${tone}`}>
        <Icon className="h-5 w-5" />
      </span>
      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500 transition group-hover:bg-brand-50 group-hover:text-brand-700">
        View all
      </span>
    </div>
    <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">{value ?? 0}</p>
    <p className="mt-1 text-sm font-medium text-slate-500">{label}</p>
  </NavLink>
)

const Dashboard = () => {
  const authState = useSelector((state: any) => state.auth)
  const studentState = useSelector((state: any) => state.student)
  const teacherState = useSelector((state: any) => state.teacher)
  const orgState = useSelector((state: any) => state.organisation)
  const staffState = useSelector((state: any) => state.staff)
  const eventsState = useSelector((state: any) => state.events)
  const expenseState = useSelector((state: any) => state.expense)
  const location = useLocation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const getStudent = async () => {
    const resp: any = await getStudentDetails(`orgId=${authState.user?.orgId}`)
    if (resp?.success) dispatch(getStudentsAPICompleted(resp.student))
  }
  const getStaffs = async () => {
    const resp: any = await getStaff(`orgId=${authState.user?.orgId}`)
    if (resp?.success) dispatch(onGetStaffAPICompleted(resp.data))
  }
  const getTeachersDetails = async () => {
    const resp: any = await getTeachers(`orgId=${authState.user?.orgId}`)
    if (resp?.success) dispatch(getTeachersAPICompleted(resp.data))
  }
  const getOrgList = async () => {
    const resp: any = await getOrg()
    if (resp?.success) dispatch(getOrgAPICompleted(resp.data))
  }
  const getEvents = async () => {
    const resp: any = await EventService.getEvents(`orgId=${authState.user?.orgId}`)
    if (resp?.success) dispatch(getEventsAPICompleted(resp.data))
  }
  const getExpenses = async () => {
    const resp: any = await getExpense(`orgId=${authState.user?.orgId}`)
    if (resp?.success) dispatch(getExpenseAPICompleted(resp.expense))
  }

  useEffect(() => {
    getStudent()
    getStaffs()
    getTeachersDetails()
    getOrgList()
    getEvents()
    getExpenses()
  }, [authState.user])

  const user = authState.user
  const role = user?.role
  const isOverview = location.pathname === '/dashboard'

  const stats: StatConfig[] = (() => {
    const studentStat: StatConfig = {
      label: 'Students',
      path: '/dashboard/student-list',
      icon: GraduationCap,
      tone: 'bg-brand-50 text-brand-600',
    }
    const teacherStat: StatConfig = {
      label: 'Teachers',
      path: '/dashboard/teacher-list',
      icon: Presentation,
      tone: 'bg-violet-50 text-violet-600',
    }
    const staffStat: StatConfig = {
      label: 'Staff',
      path: '/dashboard/staff-list',
      icon: Users,
      tone: 'bg-emerald-50 text-emerald-600',
    }
    const eventStat: StatConfig = {
      label: 'Events',
      path: '/dashboard/event-list',
      icon: CalendarDays,
      tone: 'bg-amber-50 text-amber-600',
    }
    const expenseStat: StatConfig = {
      label: 'Expenses',
      path: '/dashboard/expense-list',
      icon: Coins,
      tone: 'bg-rose-50 text-rose-600',
    }
    if (role === AppEnum.ROLE_STAFF) {
      return [
        { ...studentStat, path: '/dashboard/student-list' },
        { ...teacherStat },
        { ...eventStat },
        { ...expenseStat },
      ]
    }
    if (role === AppEnum.ROLE_ADMIN) {
      return [{ ...studentStat }, { ...teacherStat }, staffStat, expenseStat]
    }
    if (role === AppEnum.ROLE_SUPER_ADMIN) {
      return [
        {
          label: 'Organisations',
          path: '/dashboard/org-list',
          icon: School,
          tone: 'bg-sky-50 text-sky-600',
        },
      ]
    }
    return []
  })()

  const statValues: Record<string, any> = {
    Students: studentState.students?.length,
    Teachers: teacherState.teachers?.length,
    Staff: staffState.staffs?.length,
    Events: eventsState.events?.length,
    Expenses: expenseState.expense?.length,
    Organisations: orgState.list?.length,
  }

  const recentEvents = (eventsState.events || []).slice(0, 4)
  const recentExpenses = (expenseState.expense || []).slice(0, 4)
  const activeRoute = routesConfig.find((it: any) => `/dashboard/${it.path}` === location.pathname)

  const logout = () => {
    ApiConfig.setAuthToken('')
    navigate('/login', { state: 'logout' })
  }

  return (
    <div className="flex min-h-screen bg-slate-100"   style={{
    "--sidebar-width": "256px",
  } as React.CSSProperties}>
      <AppSideNavBar>
        <div className="mb-6 px-2">
          <NavLink to="/" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 text-lg font-black text-white shadow-sm">
              E
            </span>
            <span className="text-lg font-black tracking-tight text-slate-900">
              Edu<span className="text-brand-600">Linka</span>
            </span>
          </NavLink>
        </div>
        <DashboardNavbar />
      </AppSideNavBar>

      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setMobileNavOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 overflow-y-auto border-r border-slate-200 bg-white px-3 py-4">
            <div className="mb-6 flex items-center justify-between px-2">
              <span className="text-lg font-black tracking-tight text-slate-900">
                Edu<span className="text-brand-600">Linka</span>
              </span>
              <button type="button" onClick={() => setMobileNavOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <DashboardNavbar onNavigate={() => setMobileNavOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-600">
                  <LayoutDashboard className="h-3.5 w-3.5" /> Dashboard
                </p>
                <h1 className="text-lg font-bold tracking-tight text-slate-900">
                  {isOverview ? 'Overview' : activeRoute?.text || 'Workspace'}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  placeholder="Search…"
                  className="w-40 bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
              </div>
              <button type="button" className="relative rounded-lg p-2 text-slate-500 transition hover:bg-slate-100" aria-label="Notifications">
                <Bell className="h-5 w-5" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent-500" />
              </button>
              <div className="flex items-center gap-3 border-l border-slate-200 pl-3">
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
                  <p className="text-xs text-slate-500">{user?.orgName || role}</p>
                </div>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white shadow-sm">
                  {(user?.name || 'EL').split(' ').map((p: string) => p[0]).slice(0, 2).join('').toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-rose-600"
                >
                  <LogOut className="h-3.5 w-3.5" /> Sign out
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
          {isOverview && (
            <div className="mx-auto max-w-7xl space-y-6">
              {stats.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {stats.map((stat) => (
                    <StatCard
                      key={stat.label}
                      label={stat.label}
                      value={statValues[stat.label]}
                      path={stat.path}
                      icon={stat.icon}
                      tone={stat.tone}
                    />
                  ))}
                </div>
              )}

              {role !== AppEnum.ROLE_STUDENT && stats.length > 0 && (
                <div className="grid gap-6 lg:grid-cols-2">
                  <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold text-slate-900">Upcoming events</h3>
                      <NavLink to="/dashboard/event-list" className="text-xs font-semibold text-brand-600 hover:text-brand-700">
                        View all
                      </NavLink>
                    </div>
                    <ul className="mt-4 divide-y divide-slate-100">
                      {recentEvents.map((event: any, index: number) => (
                        <li key={index} className="flex items-center gap-3 py-3">
                          <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-50 text-amber-600">
                            <CalendarDays className="h-5 w-5" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-800">{event?.name || event?.title || 'School event'}</p>
                            <p className="text-xs text-slate-500">{event?.date ? new Date(event.date).toDateString() : 'Date to be announced'}</p>
                          </div>
                        </li>
                      ))}
                      {recentEvents.length === 0 && <li className="py-6 text-sm text-slate-400">No events scheduled yet.</li>}
                    </ul>
                  </section>

                  <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold text-slate-900">Recent expenses</h3>
                      <NavLink to="/dashboard/expense-list" className="text-xs font-semibold text-brand-600 hover:text-brand-700">
                        View all
                      </NavLink>
                    </div>
                    <ul className="mt-4 divide-y divide-slate-100">
                      {recentExpenses.map((expense: any, index: number) => (
                        <li key={index} className="flex items-center justify-between gap-3 py-3">
                          <div className="flex items-center gap-3">
                            <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-50 text-rose-600">
                              <Coins className="h-5 w-5" />
                            </span>
                            <div>
                              <p className="text-sm font-semibold text-slate-800">{expense?.name || expense?.type || 'Expense'}</p>
                              <p className="text-xs text-slate-500">{expense?.date ? new Date(expense.date).toDateString() : '—'}</p>
                            </div>
                          </div>
                          <span className="text-sm font-bold text-slate-900">₹ {expense?.amount ?? '—'}</span>
                        </li>
                      ))}
                      {recentExpenses.length === 0 && <li className="py-6 text-sm text-slate-400">No expenses recorded yet.</li>}
                    </ul>
                  </section>
                </div>
              )}

              {role === AppEnum.ROLE_STUDENT && <StudentDashboard />}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default Dashboard
