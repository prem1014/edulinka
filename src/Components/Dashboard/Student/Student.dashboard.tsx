import React from 'react';
import * as Uitility from '../../../Shared/Utils/Utility';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { BookOpen, CalendarDays, ClipboardCheck, GraduationCap, CalendarClock, ListChecks } from 'lucide-react';

const StudentDashboard = () => {
    const navigate = useNavigate();
    const { events } = useSelector((state: any) => state.events);

    const navigateTo = (query: string) => {
        navigate('/dashboard/view-homework', { state: { query: query } })
    }

    const quickTiles = [
        {
            label: 'Today Home Work',
            description: 'Homework assigned for today',
            icon: CalendarClock,
            tone: 'bg-emerald-50 text-emerald-600',
            onClick: () => navigateTo(`date=${Uitility.convertDateToString(new Date())}`)
        },
        {
            label: 'All Home Work',
            description: 'Browse every homework entry',
            icon: ListChecks,
            tone: 'bg-violet-50 text-violet-600',
            onClick: () => navigateTo('all')
        },
        {
            label: 'Attendance',
            description: 'Check your attendance record',
            icon: ClipboardCheck,
            tone: 'bg-amber-50 text-amber-600',
            path: '/dashboard/view-attendance'
        },
        {
            label: 'Results',
            description: 'View your published results',
            icon: GraduationCap,
            tone: 'bg-sky-50 text-sky-600',
            path: '/dashboard/view-result'
        }
    ];

    const upcomingEvents = (events || []).slice(0, 4);

    return (
        <div className="space-y-6">
            <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-brand-600 to-accent-500 p-8 text-white shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/80">Student space</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Welcome back to your learning hub</h2>
                <p className="mt-2 max-w-xl text-sm text-white/85">
                    Track your homework, attendance, results and school events from one place.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                        type="button"
                        onClick={() => navigateTo(`date=${Uitility.convertDateToString(new Date())}`)}
                        className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow-xs transition hover:bg-white/90"
                    >
                        <BookOpen className="h-4 w-4" /> Today&apos;s homework
                    </button>
                    <NavLink
                        to="/dashboard/event-list"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                        <CalendarDays className="h-4 w-4" /> School events
                    </NavLink>
                </div>
            </section>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {quickTiles.map((tile: any) => {
                    const TileIcon = tile.icon;
                    const content = (
                        <>
                            <span className={`grid h-11 w-11 place-items-center rounded-xl ${tile.tone}`}>
                                <TileIcon className="h-5 w-5" />
                            </span>
                            <p className="mt-4 text-sm font-semibold text-slate-900">{tile.label}</p>
                            <p className="mt-1 text-xs text-slate-500">{tile.description}</p>
                        </>
                    );
                    return tile.path ? (
                        <NavLink
                            key={tile.label}
                            to={tile.path}
                            className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
                        >
                            {content}
                        </NavLink>
                    ) : (
                        <button
                            key={tile.label}
                            type="button"
                            onClick={tile.onClick}
                            className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
                        >
                            {content}
                        </button>
                    );
                })}
            </div>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-slate-900">Upcoming events</h3>
                    <NavLink to="/dashboard/event-list" className="text-xs font-semibold text-brand-600 hover:text-brand-700">
                        View all
                    </NavLink>
                </div>
                <ul className="mt-4 divide-y divide-slate-100">
                    {upcomingEvents.map((event: any, index: number) => (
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
                    {upcomingEvents.length === 0 && (
                        <li className="py-6 text-sm text-slate-400">No events scheduled yet.</li>
                    )}
                </ul>
            </section>
        </div>
    )
}

export default StudentDashboard;
