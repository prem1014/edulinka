import React, { useEffect, useState } from 'react';

import { getStudentDetails } from '../../../Services/student/student.service';
import AttendanceService from '../../../Services/attendance/attendance.service';
import * as Utility from '../../../Shared/Utils/Utility';
import { useSelector } from 'react-redux';

import MSPieChart from '../../Shared/Chart/PieChart.component';
import MSCard from '../../Shared/Card/Card.component';

// Literal class maps keep every Tailwind variant discoverable by the scanner.
const TODAY_STATUS_CLASSES: Record<string, string> = {
    P: 'border-emerald-400 bg-emerald-50 text-emerald-700',
    L: 'border-amber-400 bg-amber-50 text-amber-700',
    A: 'border-rose-500 bg-rose-50 text-rose-700',
    '': 'border-slate-300 bg-white text-slate-400'
};

const TODAY_STATUS_LABELS: Record<string, string> = {
    P: 'Present',
    L: 'Leave',
    A: 'Absent'
};

const ViewAttendance: React.FC<any> = (props: any) => {
    const authState = useSelector((state: any) => state.auth);
    const [todayStatus, setTodayStatus] = useState('');
    const [attendencePercentage, setAttendencePercentage] = useState(0);
    const [currentMonthPercentage, setCurrentMonthPercentage] = useState(0);
    const [attendanceRec, setAttendanceRec] = useState([]);
    const [chartData, setChartData] = useState([]);

    const chartOptions = {
        //title: 'Attendance',
        legend: 'none',
        colors: ['#10b981', '#f59e0b', '#f43f5e']
    }

    const getStudentAttendance = async () => {
        console.log('authState', authState)
        const res: any = await getStudentDetails('studentId=' + authState?.user.userName);
        if (res.success) {
            let query = 'orgId=' + res.student[0].orgId + '&sessionYear=' + Utility.getSessionYear(new Date());
            query = query + '&classId=' + res.student[0].classStandard;
            AttendanceService.getAttendance(query)
                .then((res: any) => {
                    setAttendanceRec(res.data);
                    getTodayAttendance(res.data);
                    getChartData(res.data);
                })
        }
    }

    const getTodayAttendance = (attendance: Array<any>) => {
        let todayAttendance = attendance.find((it) => it.date === Utility.convertDateToString(new Date));
        console.log(todayAttendance);
        if (todayAttendance) {
            todayAttendance = todayAttendance.attendance.find((it: any) => it.studentId === authState?.user.userName);
            setTodayStatus(todayAttendance.status);
        }
    }

    const getChartData = (attendance: Array<any>) => {
        let P = 0;
        let L = 0;
        let A = 0;
        attendance.map(it => {
            const dailyAttendance = it.attendance.find((it: any) => it.studentId === authState?.user.userName);
            if (dailyAttendance.status === 'P') {
                P = P + 1
            } else if (dailyAttendance.status === 'L') {
                L = L + 1
            } else if (dailyAttendance.status === 'A') {
                A = A + 1;
            }
        });
        const chartData: any = [
            ['Attendance', 'Session ' + Utility.getSessionYear(new Date())],
            ['P', P],
            ['L', L],
            ['A', A]
        ];
        console.log(chartData)
        setChartData(chartData);
        setAttendencePercentage(Number((((P) / (P + L + A)) * 100).toFixed(2)));
        setCurrentMonthPercentage(Utility.getAttendancePerByMonth(attendance, new Date().getMonth()));

    }

    useEffect(() => {
        getStudentAttendance()
    }, [authState])

    return (
        <section className="mx-auto w-full max-w-5xl">
            <div className="mb-6 text-center">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Attendance Details</h2>
                <p className="mt-1 text-sm text-slate-500">Your attendance summary for the current session.</p>
            </div>
            <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 lg:col-span-5">
                    <MSCard>
                        <div className="text-center">
                            <h6 className="text-sm font-semibold text-slate-500">Today Status</h6>
                            <div
                                className={`mx-auto mt-5 flex h-32 w-32 items-center justify-center rounded-full border-[10px] text-2xl font-bold ${TODAY_STATUS_CLASSES[todayStatus] || TODAY_STATUS_CLASSES['']}`}
                            >
                                <span>{TODAY_STATUS_LABELS[todayStatus] || todayStatus || 'Not marked'}</span>
                            </div>
                        </div>
                        <div className="my-6 border-t border-slate-100" />
                        <div className="text-center">
                            <h6 className="text-sm font-semibold text-slate-500">Overall Attendance</h6>
                            <h5 className="text-2xl font-bold tracking-tight text-slate-900">{attendencePercentage}%</h5>
                            <h6 className="mt-4 text-sm font-semibold text-slate-500">This month</h6>
                            <h5 className="text-2xl font-bold tracking-tight text-slate-900">{currentMonthPercentage}%</h5>
                        </div>
                    </MSCard>
                </div>
                <div className="col-span-12 lg:col-span-7">
                    <MSCard>
                        <div className="grid grid-cols-3 gap-3 text-sm text-slate-600">
                            <div className="flex items-center gap-2">
                                <span className="inline-block h-3 w-14 rounded-full bg-emerald-400" />
                                <span>Present</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="inline-block h-3 w-14 rounded-full bg-amber-400" />
                                <span>Leave</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="inline-block h-3 w-14 rounded-full bg-rose-500" />
                                <span>Absent</span>
                            </div>
                        </div>
                        {
                            chartData.length > 0 &&
                            <div className="mt-6 flex justify-center">
                                <MSPieChart
                                    options={chartOptions}
                                    data={chartData}
                                />
                            </div>
                        }
                    </MSCard>
                </div>
            </div>
        </section>
    )
}

export default ViewAttendance
