import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import routesConfig from './Dashboard.routes.config'
import {
  BadgeIndianRupee,
  BookOpenCheck,
  BriefcaseBusiness,
  CalendarClock,
  CalendarDays,
  ClipboardList,
  Coins,
  FileBarChart,
  GraduationCap,
  Library,
  Presentation,
  ReceiptIndianRupee,
  School,
  UserCog,
  Users,
} from 'lucide-react'

const NAV_META: Record<string, { group: string; icon: any }> = {
  'newstudent': { group: 'People', icon: GraduationCap },
  'student-list': { group: 'People', icon: Users },
  'newsteacher': { group: 'People', icon: Presentation },
  'teacher-list': { group: 'People', icon: Users },
  'staff': { group: 'People', icon: UserCog },
  'staff-list': { group: 'People', icon: Users },
  'org-list': { group: 'People', icon: School },
  'subject': { group: 'Academics', icon: Library },
  'exam-schedule': { group: 'Academics', icon: CalendarClock },
  'view-exam': { group: 'Academics', icon: CalendarDays },
  'result': { group: 'Academics', icon: ClipboardList },
  'view-result': { group: 'Academics', icon: BookOpenCheck },
  'add-attendance': { group: 'Academics', icon: ClipboardList },
  'view-attendance': { group: 'Academics', icon: CalendarDays },
  'add-homework': { group: 'Academics', icon: BookOpenCheck },
  'view-homework': { group: 'Academics', icon: BookOpenCheck },
  'fee': { group: 'Finance', icon: BadgeIndianRupee },
  'fee-structure': { group: 'Finance', icon: ReceiptIndianRupee },
  'busfee': { group: 'Finance', icon: ReceiptIndianRupee },
  'reports': { group: 'Finance', icon: FileBarChart },
  'fin-reports': { group: 'Finance', icon: FileBarChart },
  'expense': { group: 'Finance', icon: Coins },
  'expense-list': { group: 'Finance', icon: Coins },
  'create-event': { group: 'Engagement', icon: CalendarDays },
  'event-list': { group: 'Engagement', icon: CalendarDays },
  'post-job': { group: 'Engagement', icon: BriefcaseBusiness },
  'job-list': { group: 'Engagement', icon: BriefcaseBusiness },
}

const GROUP_ORDER = ['People', 'Academics', 'Finance', 'Engagement']

const DashboardNavbar = ({ onNavigate }: any) => {
  const authState = useSelector((state: any) => state.auth)

  const items = routesConfig.filter(
    (it: any) => !it.hidden && it.roles?.includes(authState.user?.role) && NAV_META[it.path],
  )

  const groups = GROUP_ORDER.map((group) => ({
    group,
    links: items.filter((it: any) => NAV_META[it.path].group === group),
  })).filter((g) => g.links.length > 0)

  const linkClass = ({ isActive }: any) =>
    `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-brand-50 text-brand-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`

  return (
    <nav className="space-y-6">
      {groups.map(({ group, links }) => (
        <div key={group}>
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">{group}</p>
          <div className="space-y-1">
            {links.map((it: any) => {
              const Icon = NAV_META[it.path].icon
              return (
                <NavLink
                  key={it.path}
                  to={it.path}
                  onClick={onNavigate}
                  className={linkClass}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{it.text}</span>
                </NavLink>
              )
            })}
          </div>
        </div>
      ))}
    </nav>
  )
}

export default DashboardNavbar
