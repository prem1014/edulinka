import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import HomeWorkService from '../../../Services/homework/homework.service';
import { useSelector } from 'react-redux';
import * as Uitility from '../../../Shared/Utils/Utility';
import { getStudentDetails } from '../../../Services/student/student.service';
import { useLocation } from 'react-router-dom';
import MSCard from '../../Shared/Card/Card.component';
import ButtonPage from '../../Shared/Form-Elements/Button';
import { CalendarDays, ClipboardList } from 'lucide-react';

const ViewHomeWork = () => {
    const authState = useSelector((state: any) => state.auth);
    const location = useLocation();
    const [homework, setHomewroks] = useState([]);

    const getHomeWorkDetails = async () => {
        const res: any = await getStudentDetails('studentId=' + authState?.user.userName);
        if (res.success) {
            let query = `orgId=${authState?.user?.orgId}&classId=${res.student[0].classStandard}`
            if (location.state?.query) {
                query = location.state?.query === 'all' ? query : `${query}&${location.state?.query}`
            }
            const resp: any = await HomeWorkService.getHomeWork(query);
            if (resp?.success) {
                setHomewroks(resp.data)
            }
        }
    }

    const markComplete = async (hmw: any) => {
        const data: any = {
            ...hmw,
            completedBy:
                hmw.completedBy ?
                    [...hmw.completedBy, { studentId: authState.user?.userName, date: new Date().getTime() }] :
                    [{ studentId: authState.user?.userName, date: new Date().getTime() }]
        }
        delete data?._id
        await HomeWorkService.saveHomeWork(data);
        getHomeWorkDetails();
    }

    const isHomeWorkDone = (completedBy: Array<any>) => {
        return completedBy?.find((cmb: any) => cmb.studentId === authState.user?.userName) ? true : false
    }

    useEffect(() => {
        getHomeWorkDetails()
    }, []);

    return (
        <section className="mx-auto w-full max-w-7xl">
            <div className="mb-6 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                    <ClipboardList className="h-5 w-5" />
                </span>
                <div>
                    <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Home Work</h2>
                    <p className="mt-1 text-sm text-slate-500">Assignments shared by your teachers. Mark each one done once you finish it.</p>
                </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {
                    homework.length > 0 &&
                    homework.sort((a: any, b: any) => {
                        if (Uitility.compareDate(a.date, b.date)) {
                            return 1;
                        } else return -1;
                    }).map((hmw: any) => {
                        return (
                            <MSCard key={hmw.homeWorkId} className="flex h-full flex-col">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-center gap-2">
                                        <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-50 text-amber-600">
                                            <CalendarDays className="h-4 w-4" />
                                        </span>
                                        <h3 className="text-base font-bold text-slate-900">{hmw.subjectId}</h3>
                                    </div>
                                    <span className="inline-flex shrink-0 items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                                        {hmw.date} - {hmw.homeWorkId}
                                    </span>
                                </div>
                                <div className="my-4 border-t border-slate-100" />
                                <div className="space-y-4">
                                    {
                                        hmw.item?.map((itm: any, index: number) => {
                                            return (
                                                <div key={index}>
                                                    <h6 className="text-sm font-semibold text-slate-800">{itm?.title}</h6>
                                                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{itm?.description}</p>
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                                <div className="mt-auto flex justify-end pt-5">
                                    {
                                        isHomeWorkDone(hmw.completedBy) ?
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                                                Completed <FontAwesomeIcon icon={faCheck} />
                                            </span> :
                                            <ButtonPage className="btn-primary" onClick={() => markComplete(hmw)}>Done</ButtonPage>
                                    }
                                </div>
                            </MSCard>
                        )
                    })
                }
                {
                    homework.length === 0 &&
                    <div className="col-span-12">
                        <MSCard>
                            <div className="flex flex-col items-center gap-2 py-6 text-center">
                                <ClipboardList className="h-8 w-8 text-slate-300" />
                                <h5 className="text-base font-semibold text-slate-700">Homework has not assgined for today</h5>
                            </div>
                        </MSCard>
                    </div>
                }
            </div>
        </section>
    )
}

export default ViewHomeWork;
