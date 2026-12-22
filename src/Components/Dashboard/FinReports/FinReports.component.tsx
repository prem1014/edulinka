import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import MSCard from '../../Shared/Card/Card.component';
import MSBarChart from '../../Shared/Chart/BarChart';
import MSPieChart from '../../Shared/Chart/PieChart.component';
import FinReportService from '../../../Services/finReport/finReport.service';
import ClassList from '../../../data/classList.json';
import { TrendingUp, Wallet, PiggyBank, Coins } from 'lucide-react';

const FinReports: React.FC<any> = () => {
    const authState = useSelector((state: any) => state.auth);

    const [projectedEarning, setProjectedEarning] = useState(0);
    const [projectedExpense, setProjectedExpense] = useState(0);
    const [netProfit, setNetProfit] = useState(0);
    const [earningDetailsByClass, setEarningDetailsByClass] = useState({
        classList: ['LKG', 'UKG', 'First Standard', 'Second Standard', 'Third Standard',  'Fourth Standard', 'Fifth Standard',
            'Sixth Standard', 'Seventh Standard', 'Eighth Standard', 'Ninth Standard', 'Tenth Standard'
        ],
        data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    })

    const getTotalEarnings = async () => {
        const totalEarning: any = await FinReportService.getEarning(`orgId=${authState?.user?.orgId}`);
        setProjectedEarning(totalEarning.earning);
        setNetProfit(Number(totalEarning.earning) - Number(projectedExpense));
    }

    const getEarningByClassId = async (classId: number) => {
        const totalEarning: any = await FinReportService.getEarningByClassId(`orgId=${authState?.user?.orgId}&classId=${classId + ''}`);
        const earningUpdated = { ...earningDetailsByClass };
        earningUpdated.data[classId + 1] = totalEarning.earning;
        setEarningDetailsByClass(earningUpdated)
    }

    useEffect( () => {
        getTotalEarnings();
        ClassList.item.forEach( (itm: any) => {
            getEarningByClassId(itm.id)
        })
    }, [])

    // react-google-charts datasets derived from the same computed state the legacy MUI chart consumed.
    const earningByClassChartData = [
        ['Class', 'Earning'],
        ...earningDetailsByClass.classList.map((cls: string, index: number) => [cls, Number(earningDetailsByClass.data[index]) || 0])
    ];

    const earningByClassChartOptions = {
        chart: { title: 'Earning by Class Standard' },
        legend: { position: 'none' }
    };

    const earningShareOptions = {
        title: 'Earning Share by Class Standard',
        pieHole: 0.4
    };

    return (
        <section className="mx-auto w-full max-w-5xl">
            <div className="mb-6">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Finance Reports</h2>
                <p className="mt-1 text-sm text-slate-500">Projected earning, expense and profit overview for the session.</p>
            </div>
            <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 sm:col-span-6 md:col-span-3">
                    <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                            <TrendingUp className="h-5 w-5" />
                        </span>
                        <div>
                            <h5 className="text-sm font-medium text-slate-500">Projected Earning for FY 24-25</h5>
                            <h3 className="mt-1 font-semibold text-slate-900">&#8377; {projectedEarning}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-span-12 sm:col-span-6 md:col-span-3">
                    <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                            <Wallet className="h-5 w-5" />
                        </span>
                        <div>
                            <h5 className="text-sm font-medium text-slate-500">Projected Expense for FY 24-25</h5>
                            <h3 className="mt-1 font-semibold text-slate-900">&#8377; {projectedExpense}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-span-12 sm:col-span-6 md:col-span-3">
                    <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                            <PiggyBank className="h-5 w-5" />
                        </span>
                        <div>
                            <h5 className="text-sm font-medium text-slate-500">Project Profit for FY 24-25</h5>
                            <h3 className="mt-1 font-semibold text-slate-900">&#8377; {netProfit}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-span-12 sm:col-span-6 md:col-span-3">
                    <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                            <Coins className="h-5 w-5" />
                        </span>
                        <div>
                            <h5 className="text-sm font-medium text-slate-500">Total Earning As Of Today</h5>
                            <h3 className="mt-1 font-semibold text-slate-900">&#8377; {netProfit}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-span-12 lg:col-span-8">
                    <MSCard>
                        <h3 className="mb-4 text-base font-semibold tracking-tight text-slate-900">Earning by Class Standard</h3>
                        <MSBarChart chartData={earningByClassChartData} options={earningByClassChartOptions} />
                    </MSCard>
                </div>
                <div className="col-span-12 lg:col-span-4">
                    <MSCard>
                        <h3 className="mb-4 text-base font-semibold tracking-tight text-slate-900">Earning Share by Class Standard</h3>
                        <MSPieChart data={earningByClassChartData} options={earningShareOptions} />
                    </MSCard>
                </div>
            </div>
        </section>
    )
}

export default FinReports;
