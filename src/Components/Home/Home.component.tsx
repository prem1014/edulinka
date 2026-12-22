import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    GraduationCap,
    CalendarCheck,
    ClipboardList,
    LineChart,
    ShieldCheck,
    MessageSquare,
    Users,
    School,
    ArrowRight,
    Sparkles,
} from 'lucide-react';

import MSCarousel from '../Shared/MS-Carousel/MS-Carousel.component';
import MSOffering from '../Shared/Offering/Offering.component';
//import ViewJobs from '../ViewJobs/ViewJobs.component';
import template1 from '../../assets/home_new.jpg';
import homeImg1 from '../../assets/home_mobile_img.jpg';
import homeImg2 from '../../assets/home2.jpg';
import workflow from '../../assets/workflow.png';
import heroImg from '../../assets/hero.png';

const features = [
    {
        icon: Users,
        chip: 'bg-brand-50 text-brand-600',
        title: 'Student & Staff Management',
        text: 'Admissions, classes, subjects, staff records and teacher allocations in one place.',
    },
    {
        icon: CalendarCheck,
        chip: 'bg-emerald-50 text-emerald-600',
        title: 'Attendance Tracking',
        text: 'Daily attendance for students and staff with instant summaries and reports.',
    },
    {
        icon: ClipboardList,
        chip: 'bg-amber-50 text-amber-600',
        title: 'Exams & Report Cards',
        text: 'Exam schedules, marks entry and automated report card generation.',
    },
    {
        icon: MessageSquare,
        chip: 'bg-sky-50 text-sky-600',
        title: 'Communication Tools',
        text: 'Homework, notices and announcements shared between teachers and parents.',
    },
    {
        icon: LineChart,
        chip: 'bg-violet-50 text-violet-600',
        title: 'Metrics Dashboard',
        text: 'Fees, expenses and results visualised on a simplified dashboard.',
    },
    {
        icon: ShieldCheck,
        chip: 'bg-rose-50 text-rose-600',
        title: 'Secure & Reliable',
        text: 'Role-based access for admins, teachers, students and parents.',
    },
];

const stats = [
    { value: '3 Months', label: 'Free service period' },
    { value: '24/7', label: 'Support availability' },
    { value: '10+', label: 'Management modules' },
    { value: '20%', label: 'Yearly plan discount' },
];

const Home = () => {
    const navigate = useNavigate();

    const carouselItemsForMobileView = [
        {
            src: homeImg1,
            alt: 'App Info 1',
            text: 'EDULINKA - A School Management Software',
            info: `Your all-in-one school management solution. We're here to simplify and streamline your school’s operations!`,
        },
        {
            src: homeImg2,
            alt: 'App Info 1',
            text: 'EDULINKA - A School Management Software',
            info: `Your all-in-one school management solution. We're here to simplify and streamline your school’s operations!`,
        },
    ];

    const carouselItems = [
        {
            src: template1,
            alt: 'App Info 1',
            text: 'EDULINKA - A School Management Software',
            info: `Your all-in-one school management solution. We're here to simplify and streamline your school’s operations!`,
        },
        {
            src: homeImg2,
            alt: 'App Info 1',
            text: 'EDULINKA - A School Management Software',
            info: `Your all-in-one school management solution. We're here to simplify and streamline your school’s operations!`,
        },
    ];

    const navigateTo = (e: any, to: string) => {
        e.preventDefault();
        navigate(to);
    };

    return (
        <div className="pb-16">
            {/* Hero */}
            <section className="bg-white">
                <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
                            <Sparkles className="h-3.5 w-3.5" />
                            School Management Software
                        </span>
                        <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                            Transform your organization digitally with EduLinka's support.
                        </h1>
                        <p className="mt-4 text-lg leading-relaxed text-slate-600">
                            Now you can effortlessly manage your school, college, or any educational institution with EduLinka.
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-500">
                            EduLinka is a comprehensive and feature-rich school management software designed for all educational
                            institutions. It streamlines everything from admissions to attendance, and from exams to report cards.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href="#"
                                onClick={(event) => navigateTo(event, '/signup')}
                                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700"
                            >
                                Get started
                                <ArrowRight className="h-4 w-4" />
                            </a>
                            <a
                                href="#"
                                onClick={(event) => navigateTo(event, '/pricing')}
                                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50"
                            >
                                Explore pricing
                            </a>
                            <a
                                href="#"
                                onClick={(event) => navigateTo(event, '/aboutus')}
                                className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-brand-700 transition hover:text-brand-800"
                            >
                                About Us
                            </a>
                        </div>
                    </div>
                    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-brand-600 via-brand-500 to-accent-500 p-2 shadow-lg">
                        <img src={heroImg} alt="EduLinka hero illustration" className="h-full w-full rounded-xl object-cover" />
                    </div>
                </div>
            </section>

            {/* Stats strip */}
            <section className="bg-slate-100">
                <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <div key={stat.label} className="text-center">
                            <p className="text-3xl font-bold tracking-tight text-slate-900">{stat.value}</p>
                            <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Feature grid */}
            <section className="bg-white">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
                    <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900">
                        Everything your institution needs
                    </h2>
                    <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-slate-600">
                        It offers more school management features than any other online system on the market, and EduLinka keeps
                        enhancing its capabilities with automatic updates.
                    </p>
                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${feature.chip}`}>
                                    <feature.icon className="h-5 w-5" />
                                </span>
                                <h3 className="mt-4 text-base font-bold text-slate-900">{feature.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why EduLinka */}
            <section className="bg-slate-100">
                <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                        <img
                            src={workflow}
                            alt="workflow"
                            className="w-full rounded-2xl border border-slate-200 bg-white object-cover shadow-sm"
                        />
                    </div>
                    <div className="lg:col-span-3">
                        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                            Why EduLinka school management system software?
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-slate-600">
                            It offers more school management features than any other online system on the market. And it doesn't
                            stop there—EduLinka is continuously enhancing its capabilities! You'll automatically receive updates
                            as new features are integrated into our software. Here are some of the key school management features:
                        </p>
                        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                            <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                <GraduationCap className="h-4 w-4 text-brand-600" />
                                Comprehensive Features
                            </li>
                            <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                <School className="h-4 w-4 text-brand-600" />
                                User-Friendly Interface
                            </li>
                            <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                <Sparkles className="h-4 w-4 text-brand-600" />
                                Customizable Solutions
                            </li>
                            <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                <LineChart className="h-4 w-4 text-brand-600" />
                                Real-Time Data Access
                            </li>
                        </ul>
                        <a
                            href="#"
                            onClick={(event) => navigateTo(event, '/knowmore')}
                            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700"
                        >
                            Know More
                            <ArrowRight className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            </section>

            {/* Carousel */}
            <section className="bg-white">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
                    <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900">Take a look inside</h2>
                    <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-slate-600">
                        A quick tour of how EduLinka simplifies and streamlines your school's operations.
                    </p>
                    <div className="mt-10 hidden md:block">
                        <MSCarousel carouselItems={carouselItems} />
                    </div>
                    <div className="mt-10 md:hidden">
                        <MSCarousel carouselItems={carouselItemsForMobileView} />
                    </div>
                </div>
            </section>

            {/* Jobs */}
            {/* <section className="bg-slate-100">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
                    <ViewJobs showMore={true} />
                </div>
            </section> */}

            {/* Register / Login cards */}
            <section className="bg-white">
                <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                        <h3 className="text-lg font-bold text-slate-900">Registration</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            If you haven't registered yet, simply click the button below to fill out the necessary information and
                            get started with the EduLinka system.
                        </p>
                        <a
                            href="#"
                            onClick={(event) => navigateTo(event, '/school-registration')}
                            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700"
                        >
                            Register
                        </a>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                        <h3 className="text-lg font-bold text-slate-900">Login</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            If you’ve already registered your organization, click the button below to log in and start managing
                            your daily activities!
                        </p>
                        <a
                            href="#"
                            onClick={(event) => navigateTo(event, '/login')}
                            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700"
                        >
                            Login
                        </a>
                    </div>
                </div>
            </section>

            {/* Offering teaser */}
            <section className="bg-slate-100">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
                    <MSOffering />
                    <div className="mt-8 text-center">
                        <a
                            href="#"
                            onClick={(event) => navigateTo(event, '/pricing')}
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50"
                        >
                            Compare plans in detail
                            <ArrowRight className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer CTA band */}
            <section className="bg-gradient-to-r from-brand-600 to-accent-500">
                <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-14 text-center sm:px-6">
                    <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-white">
                        Ready to digitize your institution with EduLinka?
                    </h2>
                    <p className="max-w-2xl text-sm leading-relaxed text-white/90">
                        Register your organization today and start managing admissions, attendance, exams and reports from a single
                        platform.
                    </p>
                    <a
                        href="#"
                        onClick={(event) => navigateTo(event, '/school-registration')}
                        className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow-xs transition hover:bg-brand-50"
                    >
                        Register your school
                        <ArrowRight className="h-4 w-4" />
                    </a>
                </div>
            </section>
        </div>
    );
};

export default Home;
