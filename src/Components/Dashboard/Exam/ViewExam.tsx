import React, { useEffect, useState } from 'react'
import MSSelect from '../../Shared/Form-Elements/DropDown.component'
import ExamList from '../../../data/examList.json';
import ExamService from '../../../Services/exam/exam.service';
import { useSelector } from 'react-redux';
import * as Utility from '../../../Shared/Utils/Utility';
import { getStudentDetails } from '../../../Services/student/student.service';
import MSDataGrid from '../../Shared/Data-Grid/Data-Grid.component';

const ViewExam = () => {
    const authState = useSelector((state: any) => state.auth);
    const examScheduleInit = { examName: '', sessionYear: '', item: [] };
    const [examSchedule, setExamSchedule] = useState(examScheduleInit);
    const [examName, setExamName] = useState('');

    const getExamSchedules = () => {
        getStudentDetails('studentId=' + authState.user.userName)
            .then((res: any) => {
                let query = 'examName=' + Utility.getValueById(ExamList.exams, examName, 'id') + '&orgId=' + res.student[0].orgId + '&sessionYear=' + Utility.getSessionYear(new Date());
                query = query + '&classId=' + res.student[0].classStandard;
                ExamService.getExam(query)
                    .then((res: any) => {
                        if (res.data[0]) setExamSchedule(res.data[0]);
                        else setExamSchedule(examScheduleInit);
                    })
            })
    }

    useEffect(() => {
        if (examName) getExamSchedules();
    }, [examName])

    const columns = [
        { key: 'subject', name: 'Subject' },
        { key: 'date', name: 'Date' },
        { key: 'time', name: 'Time' }
    ];

    const onDDChanged = (value: string) => {
        setExamName(value);
    }

    return (
        <section className="mx-auto w-full max-w-5xl">
            <div className="mb-6 text-center">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Exam Schedule</h2>
                <p className="mt-1 text-sm text-slate-500">Select an exam to view its subject-wise schedule.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="grid grid-cols-12">
                    <div className="col-span-12 sm:col-span-6 sm:col-start-4 md:col-span-6 md:col-start-4">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="examName">
                            Select Exam Name
                        </label>
                        <MSSelect
                            label="Select Exam Name"
                            options={ExamList.exams}
                            value={examName}
                            onChange={(value: string) => onDDChanged(value)}
                        />
                    </div>
                </div>
                <div className="my-6 border-t border-slate-100" />
                <div className="text-center">
                    <h5 className="text-lg font-bold tracking-tight text-brand-600">{examSchedule?.examName}</h5>
                    <h5 className="text-sm font-semibold text-slate-500">{examSchedule?.sessionYear}</h5>
                </div>
                <div className="mt-6">
                    {examSchedule?.item?.length > 0 &&
                        <MSDataGrid rows={examSchedule.item} cols={columns} title="Exam Schedule" />
                    }
                </div>
                {
                    examSchedule?.item?.length === 0 && examName &&
                    <div className="py-10 text-center text-sm text-slate-400">
                        No records found for the selected exam yet.
                    </div>
                }
            </div>
        </section>
    )
}

export default ViewExam;
