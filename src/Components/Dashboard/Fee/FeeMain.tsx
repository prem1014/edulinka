import React, { useState } from 'react';
import AddStudentFee from './AddFee';
import BusFee from './BusFee';

interface ITab {
    id: string;
    text: string;
    content: React.ReactNode;
}

/**
 * Tailwind replacement for the legacy bootstrap Nav/NavLink + Outlet tab shell.
 * The tab mechanism is local state driven; tab contents keep their own data logic.
 */
const FeeMain = () => {
    const [activeTab, setActiveTab] = useState('school-fee');

    const tabs: Array<ITab> = [
        { id: 'school-fee', text: 'School Fee', content: <AddStudentFee /> },
        { id: 'bus-fee', text: 'Bus Fee', content: <BusFee /> }
    ];

    return (
        <section className="mx-auto w-full max-w-5xl">
            <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={
                            activeTab === tab.id
                                ? 'rounded-lg bg-white px-5 py-2 text-sm font-semibold text-brand-700 shadow-sm'
                                : 'rounded-lg px-5 py-2 text-sm font-medium text-slate-500 transition hover:text-slate-700'
                        }
                    >
                        {tab.text}
                    </button>
                ))}
            </div>
            <div className="mt-6">
                {tabs.find((tab) => tab.id === activeTab)?.content}
            </div>
        </section>
    );
}

export default FeeMain;
