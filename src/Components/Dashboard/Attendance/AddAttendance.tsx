import React, { useEffect, useState } from 'react';
import MSSelect from '../../Shared/Form-Elements/DropDown.component'
import ButtonPage from '../../Shared/Form-Elements/Button';

import IFormField from '../../Shared/interface/form-field';
import InputPage from '../../Shared/Form-Elements/Input';
import SubjectService from '../../../Services/subject/subject.service';
import PageHeader from '../../Shared/PageHeader/PageHeader.component';
import { getStudentDetails } from '../../../Services/student/student.service';
import AttendanceService from '../../../Services/attendance/attendance.service';
import * as Utility from '../../../Shared/Utils/Utility';
import classList from '../../../data/classList.json';

import { useSelector } from 'react-redux';


interface IAttendacne {
    [classId: string]: IFormField;
    section: IFormField;
    date: IFormField;
    subject: IFormField
}

interface IAttendanceForm {
    attendance: IAttendacne,
    valid: boolean
}

// Literal class maps keep every Tailwind variant discoverable by the scanner.
const STATUS_CHIP_CLASSES: Record<string, string> = {
    P: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    L: 'bg-amber-50 text-amber-700 border-amber-200',
    A: 'bg-rose-50 text-rose-700 border-rose-200'
};

const STATUS_CHIP_IDLE_CLASSES: string = 'bg-white text-slate-500 border-slate-300 hover:border-slate-400';

const AddAttendance = (props: any) => {
    const authState = useSelector((state: any) => state.auth);
    const [sectionList, setSectionList] = useState([]);
    const [subjectList, setSubjectList] = useState([]);
    const [studentList, setStudentList] = useState([]);
    const [markedAttendance, setMarkedAttendance] = useState([]);

    const attInit: IAttendanceForm = {
        attendance: {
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
            section: {
                type: 'select',
                name: 'section',
                value: '',
                valid: false,
                touched: false,
                label: 'Select section',
                validation: {
                    required: true,
                    message: ''
                }
            },
            subject: {
                type: 'select',
                name: 'subject',
                value: '',
                valid: false,
                touched: false,
                label: 'Select subject',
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

    const [attendanceForm, setAttendanceForm] = useState(attInit);

    const pageHeader: Array<any> = [
        {
            name: 'Roll No',
            className: 'col-lg-1 col-md-1 col-2'
        },
        {
            name: 'Student Name',
            className: 'col-lg-4 col-md-4 col-6'
        },
        {
            name: 'Father Name',
            className: 'col-lg-4 col-md-4 col-12'
        },
        {
            name: 'Status',
            className: 'col-lg-3 col-md-3 col-4'
        },
    ]

    const onDDChanged = (value: string, name: string) => {
        let attendanceFormUpdated = { ...attendanceForm };
        attendanceFormUpdated.attendance[name].value = value;
        attendanceFormUpdated.attendance[name].valid = true;
        attendanceFormUpdated.attendance[name].touched = true;
        if (name === 'classId') {
            let currentSection: any = getCurrentSections(value);
            setSectionList(currentSection);
            getSubjects(value);
            getStudents(value);
            attendanceFormUpdated.attendance.section.value = '';
            attendanceFormUpdated.attendance.subject.value = '';
            attendanceFormUpdated.attendance.date.value = '';
        } else if(name === 'section' || name === 'subject') {
            attendanceFormUpdated.attendance.date.value = '';
            setMarkedAttendance([]);
        }
        setAttendanceForm(attendanceFormUpdated);
    }

    const onDateChanged = (e: any) => {
        const value = e;
        let attendanceFormUpdated = { ...attendanceForm };
        attendanceFormUpdated.attendance.date.value = value;
        attendanceFormUpdated.attendance.date.valid = true;
        attendanceFormUpdated.attendance.date.touched = true;
        setAttendanceForm(attendanceFormUpdated);
        getAttendance(value);
    }

    const getCurrentSections = (value: any) => {
        let currentSection: any = classList.item.find((it: any) => it.id === Number(value));
        currentSection = currentSection?.section?.map((it: any) => {
            return {
                id: it.sectionId,
                name: it.name
            }
        });
        return currentSection || [];

    }

    const getSubjects = (classId: any) => {
        const query = 'orgId=' + authState?.user?.orgId + '&classId=' + classId;
        SubjectService.getSubject(query)
            .then((res: any) => {
                if (res.data[0]) {
                    setSubjectList(res.data[0]?.item?.map((it: any) => {
                        it._id = it.name;
                        return it;
                    }));
                }
            })
    }

    const getStudents = async (classId: any) => {
        const query = 'orgId=' + authState?.user?.orgId + '&classStandard=' + classId;
        const resp: any = await getStudentDetails(query);
        if (resp.student) {
            const st = resp.student?.map( (it: any) => {
                it.status = checkStudentAttendance(it.studentId);
                return it;
            });
            setStudentList(st);
        }
    }

    const getAttendance = (date: string) => {
        let query = 'orgId=' + authState?.user?.orgId + '&classId=' + attendanceForm.attendance.classId.value + '&date=' + date;
        query = query + '&subject=' + attendanceForm.attendance.subject.value;
        AttendanceService.getAttendance(query)
        .then( (res: any) => {
            setMarkedAttendance(res.data);
            let studentListUpdated: any = [ ...studentList ];

            studentListUpdated = studentListUpdated.map( (st: any) => {
                let studentFromAttendance = res.data[0]?.attendance.find( (it: any) => it.studentId === st.studentId);
                if(studentFromAttendance?.status) {
                    st.status = studentFromAttendance?.status
                } else {
                    st.status = studentFromAttendance?.status
                }
                return st;
            });

            setStudentList(studentListUpdated);
        });
    }

    const checkStudentAttendance = (studentId: string) => {
        let isPresent = false;
        let isLeave = false;
        let isAbesnt = false;
        if(isPresent) {
            return 'P';
        } else if(isLeave) {
            return 'L';
        } else if(isAbesnt) {
            return 'A';
        } else {
            return 'Not Marked'
        }
    }

    const  markAttendence = (student: any, status: string) => {
        const st: any = studentList.map( (item: any) => {
            if(student.studentId === item.studentId) {
                item.status = status;
            }
            return item;
        });
        setStudentList(st);
    }

    const save = () => {
        const st = studentList.map( (item: any) => {
            return {
                studentId: item.studentId,
                rollNo: item.rollNo,
                section: item.section,
                status: item.status,
            }
        });
        const attendanceDetails: any = {
            date: attendanceForm.attendance.date.value,
            subject: attendanceForm.attendance.subject.value,
            teacherId: authState?.user?.username,
            attendance: st,
            orgId: authState.user?.orgId,
            classId: attendanceForm.attendance.classId.value,
            sessionYear: Utility.getSessionYear(new Date())
        }

        if(markedAttendance.length > 0) {
            const d: any = [ ...markedAttendance ];
            attendanceDetails._id = d[0]._id;
            AttendanceService.updateAttendacne(attendanceDetails)
        } else {
            AttendanceService.saveAttendance(attendanceDetails)
        }
    }

    return (
        <section className="mx-auto w-full max-w-5xl">
            <div className="mb-6 text-center">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Create Attendance</h2>
                <p className="mt-1 text-sm text-slate-500">Pick the class, section, subject and date, then mark each student present, on leave or absent.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="grid grid-cols-12 gap-x-5 gap-y-5">
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="classId">
                            {attendanceForm.attendance.classId.label}
                        </label>
                        <MSSelect
                            label={attendanceForm.attendance.classId.label}
                            options={classList.item}
                            value={attendanceForm.attendance.classId.value}
                            onChange={(value: string) => onDDChanged(value, attendanceForm.attendance.classId.name)}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="section">
                            {attendanceForm.attendance.section.label}
                        </label>
                        <MSSelect
                            label={attendanceForm.attendance.section.label}
                            options={sectionList}
                            value={attendanceForm.attendance.section.value}
                            disabled={sectionList.length === 0}
                            onChange={(event: string) => onDDChanged(event, attendanceForm.attendance.section.name)}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="subject">
                            {attendanceForm.attendance.subject.label}
                        </label>
                        <MSSelect
                            label={attendanceForm.attendance.subject.label}
                            options={subjectList}
                            value={attendanceForm.attendance.subject.value}
                            onChange={(event: string) => onDDChanged(event, attendanceForm.attendance.subject.name)}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="date">
                            Date
                        </label>
                        <InputPage type="date"
                            onChange={(event: any) => onDateChanged(event)}
                            value={attendanceForm.attendance.date.value}
                            label="Date"
                            validation={attendanceForm.attendance.date.validation}
                        />
                    </div>
                </div>
                {
                    markedAttendance.length > 0 &&
                    <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-700">
                        Today attendance for the selected class and subject has already been marked, please update it.
                    </div>
                }
                {
                    studentList.length > 0 && attendanceForm.attendance.date.value && attendanceForm.attendance.subject.value &&
                    <div className="mt-6">
                        <PageHeader cols={pageHeader} />
                        <div className="mt-3 max-h-[420px] space-y-3 overflow-y-auto pr-1">
                            {
                                studentList.map((student: any, i: number) => (
                                    <div
                                        key={student.studentId || i}
                                        className="grid grid-cols-12 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
                                    >
                                        <div className="col-span-2 sm:col-span-1 md:col-span-1">
                                            <span className="text-sm font-semibold text-slate-900">{student.rollNo}</span>
                                        </div>
                                        <div className="col-span-10 sm:col-span-4 md:col-span-4">
                                            <span className="text-sm text-slate-700">{student.firstName} {student.surName}</span>
                                        </div>
                                        <div className="col-span-12 sm:col-span-4 md:col-span-4">
                                            <span className="text-sm text-slate-500">{student.fatherName}</span>
                                        </div>
                                        <div className="col-span-12 flex flex-wrap items-center gap-2 sm:col-span-3 md:col-span-3">
                                            <button
                                                type="button"
                                                onClick={() => markAttendence(student, 'P')}
                                                className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${student.status === 'P' ? STATUS_CHIP_CLASSES.P : STATUS_CHIP_IDLE_CLASSES}`}
                                            >
                                                Present
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => markAttendence(student, 'L')}
                                                className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${student.status === 'L' ? STATUS_CHIP_CLASSES.L : STATUS_CHIP_IDLE_CLASSES}`}
                                            >
                                                Leave
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => markAttendence(student, 'A')}
                                                className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${student.status === 'A' ? STATUS_CHIP_CLASSES.A : STATUS_CHIP_IDLE_CLASSES}`}
                                            >
                                                Absent
                                            </button>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                        <div className="mt-6 flex items-center justify-center gap-3">
                            <ButtonPage
                                className="btn-primary"
                                onClick={save}
                                text={markedAttendance.length > 0 ? 'Update' : 'Save'}
                            />
                        </div>
                    </div>
                }
            </div>
        </section>
    )
}

export default AddAttendance;
