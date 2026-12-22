import React, { useEffect, useState } from 'react'
import ButtonPage from '../../Shared/Form-Elements/Button'
import MSSelect from '../../Shared/Form-Elements/DropDown.component'
import ExamList from '../../../data/examList.json';
import IFormField from '../../Shared/interface/form-field';
import * as FormValidation from '../../../Shared/form-validator';
import ExamService from '../../../Services/exam/exam.service';
import SubjectService from '../../../Services/subject/subject.service';
import { useSelector } from 'react-redux';
import classList from '../../../data/classList.json';
import * as Uitility from '../../../Shared/Utils/Utility';
import MSDatePicker from '../../Shared/Form-Elements/DatePicker.component';
import RMPlusButton from '../../Shared/Form-Elements/PlusButton';
import RMMinusButton from '../../Shared/Form-Elements/MinusButton';

interface IExamSchedule {
    [subject: string]: IFormField;
    examId: IFormField;
    classId: IFormField;
    date: IFormField
}

interface IExamScheduleForm {
    examSchedule: IExamSchedule,
    valid: boolean
}

const AddExam = () => {
    const authState = useSelector((state: any) => state.auth);
    const [subject, setSubject] = useState([{ subject: '', date: new Date(), time: '08:00', fullDate: new Date() }]);
    const [subjectList, setSubjectList] = useState([]);

    const examScheduleFormInit: IExamScheduleForm = {
        examSchedule: {
            subject: {
                type: 'text',
                name: 'subject',
                value: '',
                valid: false,
                touched: false,
                label: 'Select Subject',
                validation: {
                    required: true,
                    message: ''
                }
            },
            examId: {
                type: 'select',
                name: 'examId',
                value: '',
                valid: false,
                touched: false,
                label: 'Select exam',
                validation: {
                    required: true,
                    message: ''
                }
            },
            classId:
            {
                type: 'select',
                name: 'classId',
                value: '',
                valid: false,
                touched: false,
                label: 'Select class standard',
                validation: {
                    required: true,
                    message: ''
                }
            },
            date: {
                type: 'date',
                name: 'date',
                value: '',
                valid: false,
                touched: false,
                label: 'Date',
                validation: {
                    required: true,
                    message: ''
                }
            }
        },
        valid: false
    }

    const [examScheduleForm, setExamScheduleForm] = useState(examScheduleFormInit);


    const handleInputChange = (e: any, type: string, fieldStatus: any, index: number) => {
        const value = e.target.value;
        let examScheduleFormUpdated = { ...examScheduleForm };
        let subjectUpdated: Array<any> = [...subject];
        examScheduleFormUpdated.examSchedule[type].value = value;
        examScheduleFormUpdated.examSchedule[type].valid = fieldStatus.valid;
        examScheduleFormUpdated.examSchedule[type].touched = true;
        examScheduleFormUpdated.valid = FormValidation.checkFormValidity(examScheduleFormUpdated.examSchedule);
        subjectUpdated[index][type] = value;
        setSubject(subjectUpdated);
        setExamScheduleForm(examScheduleFormUpdated);
    }

    const onDDChanged = (value: any, name: string) => {
        let examScheduleFormUpdated = { ...examScheduleForm };
        examScheduleFormUpdated.examSchedule[name].value = value;
        examScheduleFormUpdated.examSchedule[name].valid = true;
        examScheduleFormUpdated.examSchedule[name].touched = true;
        setExamScheduleForm(examScheduleFormUpdated);
    }

    const onDateChanged = (e: any, i: number) => {
        const value = e;
        let examScheduleFormUpdated = { ...examScheduleForm };
        let subjectUpdated: Array<any> = [...subject];
        examScheduleFormUpdated.examSchedule.date.value = e.format('DD-MM-YYYY hh:mm');
        examScheduleFormUpdated.examSchedule.date.valid = true;
        examScheduleFormUpdated.examSchedule.date.touched = true;
        const dateObj = new Date(value);
        subjectUpdated[i].fullDate = value;
        subjectUpdated[i].date = dateObj.getDate() + '/' + (dateObj.getMonth() + 1) + '/' + dateObj.getFullYear();
        const h = dateObj.getHours() > 9 ? dateObj.getHours() : '0' + dateObj.getHours();
        const m = dateObj.getMinutes() > 9 ? dateObj.getMinutes() : '0' + dateObj.getMinutes();
        subjectUpdated[i].time = h + ':' + m;
        setSubject(subjectUpdated);
        setExamScheduleForm(examScheduleFormUpdated);
    }

    const add = (i: number) => {
        let updatedSubject = [...subject];
        updatedSubject.push({ subject: '', date: new Date(), time: '08:00', fullDate: new Date() });
        setSubject(updatedSubject);
    }

    const remove = (i: number) => {
        if (subject.length === 0) return;
        let updatedSubject = [...subject];
        updatedSubject.splice(i, 1)
        setSubject(updatedSubject);
    }

    const save = () => {
        const examDetails = {
            orgId: authState?.user?.orgId,
            classId: examScheduleForm.examSchedule.classId.value,
            item: subject,
            date: new Date().getTime(),
            sessionYear: Uitility.getSessionYear(new Date()),
            examId: examScheduleForm.examSchedule.examId.value,
            examName: Uitility.getValueById(ExamList.exams, examScheduleForm.examSchedule.examId.value, 'id')
        }
        console.log(examDetails);
        ExamService.saveExam(examDetails);
    }

    const getSubjectList = (classId: string) => {
        const query = 'orgId=' + authState?.user?.orgId + '&classId=' + classId;
        SubjectService.getSubject(query)
            .then((res: any) => {
                if (res.data?.length > 0) {
                    setSubjectList(res.data[0].item.map((it: any) => {
                        it._id = it.name;
                        return it;
                    }));
                }
            })
    }

    const getExamList = async (examId: string) => {
        const examDetails = await ExamService.getExam(
            `examId=${examId}&classId=${examScheduleForm.examSchedule.classId.value}&orgId=${authState?.user?.orgId}&sessionYear=${Uitility.getSessionYear(new Date())}`);
        setSubject(examDetails.data[0].item)
    }

    const onSubjectChanged = (value: string, index: number) => {
        let subjectUpdated: Array<any> = [...subject];
        subjectUpdated[index].subject = value;
        setSubject(subjectUpdated);
    }

    useEffect(() => {
        if (examScheduleForm.examSchedule.classId.value) {
            getSubjectList(examScheduleForm.examSchedule.classId.value);
            getExamList(examScheduleForm.examSchedule.examId.value)
        }
    }, [examScheduleForm.examSchedule.classId.value]);

    return (
        <section className="mx-auto w-full max-w-5xl">
            <div className="mb-6 text-center">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Exam Schedule</h2>
                <p className="mt-1 text-sm text-slate-500">Pick the exam and class, then schedule each subject paper.</p>
            </div>
            <form
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                onSubmit={(e) => e.preventDefault()}
            >
                <div className="grid grid-cols-12 gap-x-5 gap-y-5">
                    <div className="col-span-12 sm:col-span-6 md:col-span-6">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="examId">
                            {examScheduleForm.examSchedule.examId.label}
                        </label>
                        <MSSelect
                            label={examScheduleForm.examSchedule.examId.label}
                            options={ExamList.exams}
                            value={examScheduleForm.examSchedule.examId.value}
                            onChange={(value: any) => onDDChanged(value, examScheduleForm.examSchedule.examId.name)}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="classId">
                            {examScheduleForm.examSchedule.classId.label}
                        </label>
                        <MSSelect
                            label={examScheduleForm.examSchedule.classId.label}
                            options={classList.item}
                            value={examScheduleForm.examSchedule.classId.value}
                            onChange={(value: any) => onDDChanged(value, examScheduleForm.examSchedule.classId.name)}
                        />
                    </div>
                </div>
                <div className="mt-6 space-y-4">
                    {
                        subject.map((sub: any, i: number) => (
                            <div
                                key={i}
                                className="grid grid-cols-12 items-end gap-x-5 gap-y-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
                            >
                                <div className="col-span-12 sm:col-span-6 md:col-span-6">
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="subject">
                                        Subject
                                    </label>
                                    <MSSelect
                                        label="Subject"
                                        options={subjectList}
                                        value={sub.subject}
                                        onChange={(value: string) => onSubjectChanged(value, i)}
                                    />
                                </div>
                                <div className="col-span-12 sm:col-span-4 md:col-span-4">
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="date">
                                        Date &amp; Time
                                    </label>
                                    <MSDatePicker
                                        onChange={(event: any) => onDateChanged(event, i)}
                                        value={typeof sub.fullDate === 'string' ? new Date(sub.fullDate) : sub.fullDate}
                                    />
                                </div>
                                <div className="col-span-12 flex items-center justify-center gap-3 sm:col-span-2 md:col-span-2">
                                    <RMPlusButton onClick={() => add(i)} />
                                    <RMMinusButton onClick={() => remove(i)} />
                                </div>
                            </div>
                        ))
                    }
                </div>
                <div className="mt-8 flex items-center justify-end gap-3 border-t border-slate-100 pt-6">
                    <ButtonPage
                        className="btn-primary"
                        onClick={save}
                        disabled={!subject[0].subject}
                        text="Save"
                    />
                </div>
            </form>
        </section>
    )
}

export default AddExam;
