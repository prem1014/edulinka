import React, { useState } from 'react';
import MSSelect from '../../Shared/Form-Elements/DropDown.component';
import ExamList from '../../../data/examList.json';
import ClassList from '../../../data/classList.json';
import { getStudentDetails } from '../../../Services/student/student.service';
import ResultService from '../../../Services/result/result.service';
import * as Utility from '../../../Shared/Utils/Utility';
import MSDataGrid from '../../Shared/Data-Grid/Data-Grid.component';
import { useSelector } from 'react-redux';

const ViewResult: React.FC<any> = (props: any) => {
    const authState = useSelector((state: any) => state.auth);
    const initData = {
        value: ''
    }
    const [resultForm, setResultForm] = useState(initData);

    const [obtainedmarks, setObtainedMarks]: any = useState([]);
    const [student, setStudent] = useState<any>();

    const columns = [
        {
            key: 'examName', name: 'Exam Name',
            formatter: () => Utility.getValueById(ExamList.exams, resultForm.value, 'id')
        },
        { key: 'subject', name: 'Subject' },
        { key: 'obtained', name: 'Obtained Marks', },
        { key: 'total', name: 'Total Marks' }
    ];

    const onDDChanged = (value: any, name: string) => {
        let resultFormUpdated = { ...resultForm };
        resultFormUpdated.value = value;
        setResultForm(resultFormUpdated);

        getStudent(resultFormUpdated.value);
    }

    const getStudent = (examId: any) => {
        getStudentDetails('studentId=' + authState.user.userName)
            .then((res: any) => {
                getResult(res.student[0], examId);
                setStudent(res.student[0]);
            })
    }

    const getResult = (student: any, examId: any) => {
        let query = 'orgId=' + student.orgId + '&examId=' + examId;
        query = query + '&sessionYear=' + Utility.getSessionYear(new Date());
        ResultService.getResult(query)
            .then((res: any) => {
                console.log(res.data);
                let marksDetails: any = [];
                if (res.data?.length > 0) {
                    res.data.forEach((m: any) => {
                        let k = m.marksDeatils?.filter((it: any) => it.studentId === student.studentId);
                        k = k?.map((it: any, i: number) => {
                            it._id = m.subject;
                            it.total = m.totalMarks;
                            it.sessionYear = res.data[0]?.sessionYear;
                            it.subject = m.subject;
                            marksDetails.push(it);
                            return it;
                        });
                    });
                    setObtainedMarks(marksDetails);
                }
            });
    }

    return (
        <section className="mx-auto w-full max-w-5xl">
            <div className="mb-6 text-center">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Exam Report</h2>
                <p className="mt-1 text-sm text-slate-500">Select an exam to view your subject-wise marks.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="grid grid-cols-12">
                    <div className="col-span-12 sm:col-span-6 sm:col-start-4 md:col-span-6 md:col-start-4">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="exam">
                            Select exam
                        </label>
                        <MSSelect
                            label="Select exam"
                            options={ExamList.exams}
                            value={resultForm.value}
                            onChange={(value: any) => onDDChanged(value, 'exam')}
                        />
                    </div>
                </div>
            </div>
            {
                obtainedmarks.length > 0 &&
                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                    <div className="grid grid-cols-12 gap-3 text-sm font-semibold text-slate-800">
                        <div className="col-span-12 sm:col-span-4 md:col-span-4">
                            Name: {student?.firstName} {student?.surName}
                        </div>
                        <div className="col-span-12 sm:col-span-3 md:col-span-3">
                            Class: {Utility.getValueById(ClassList.item, student.classStandard, 'id')}
                        </div>
                        <div className="col-span-12 sm:col-span-5 md:col-span-5">
                            Session Year: {obtainedmarks[0].sessionYear}
                        </div>
                    </div>
                    <div className="my-6 border-t border-slate-100" />
                    <MSDataGrid rows={obtainedmarks} cols={columns} title="" emptyMessage="No marks published for this exam yet." />
                </div>
            }
        </section>
    )
}

export default ViewResult;
