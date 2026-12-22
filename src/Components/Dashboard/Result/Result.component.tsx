import React, { useEffect, useState } from 'react';

import ExamList from '../../../data/examList.json';
import IFormField from '../../Shared/interface/form-field';
import MSSelect from '../../Shared/Form-Elements/DropDown.component';
import InputPage from '../../Shared/Form-Elements/Input';
import SubjectService from '../../../Services/subject/subject.service';
import { getStudentDetails } from '../../../Services/student/student.service';
import * as Utility from '../../../Shared/Utils/Utility';

import ButtonPage from '../../Shared/Form-Elements/Button';
import ResultService from '../../../Services/result/result.service';
import { useSelector } from 'react-redux';
import classList from '../../../data/classList.json';
import PageHeader from '../../Shared/PageHeader/PageHeader.component';

interface IResult {
    [classId: string]: IFormField;
    section: IFormField;
    subject: IFormField;
    exam: IFormField;
    totalMarks: IFormField;
    examDate: IFormField;
}

interface IResultForm {
    result: IResult;
    valid: boolean
}

const Result = () => {
    const authState = useSelector((state: any) => state.auth);
    const initResult: IResultForm = {
        result: {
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
            exam: {
                type: 'select',
                name: 'exam',
                value: '',
                valid: false,
                touched: false,
                label: 'Select exam',
                validation: {
                    required: true,
                    message: ''
                }
            },
            examDate: {
                type: 'date',
                name: 'examDate',
                value: '',
                valid: false,
                touched: false,
                label: 'Exam Date',
                validation: {
                    required: true,
                    message: ''
                }
            },
            totalMarks: {
                type: 'text',
                name: 'totalMarks',
                value: '',
                valid: false,
                touched: false,
                label: 'Total Marks',
                validation: {
                    required: true,
                    message: ''
                }
            }
        },
        valid: false
    }

    const [resultForm, setResultForm] = useState(initResult);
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
            name: 'Marks Obtained',
            className: 'col-lg-3 col-md-3 col-4'
        },
    ]
    const [sectionList, setSectionList] = useState([]);
    const [subjectList, setSubjectList] = useState([]);
    const [studentList, setStudentList] = useState([]);
    const [marksDetails, setMarkDetails] = useState([]);
    const [savedResult, setSavedResult] = useState([]);

    const onDDChanged = (value: any, name: string) => {
        let resultFormUpdated = { ...resultForm };
        resultFormUpdated.result[name].value = value;
        resultFormUpdated.result[name].valid = true;
        resultFormUpdated.result[name].touched = true;
        if (name === 'classId') {
            const section: any = classList.item.find((cl: any) => cl.id === Number(value))?.section;
            setSectionList(section);
            getSubjects(value);
            getStudents(value);
            resultFormUpdated.result.section.value = '';
            resultFormUpdated.result.subject.value = '';
            resultFormUpdated.result.examDate.value = '';
        } else if (name === 'section' || name === 'subject') {
            resultFormUpdated.result.examDate.value = '';
            resultFormUpdated.result.exam.value = '';
            resultFormUpdated.result.totalMarks.value = '';
        } else if (name === 'exam') {
            getResult(value);
        }
        setResultForm(resultFormUpdated);
    }

    const inputChangeHandler = (value: any, name: string, fieldStatus: any) => {
        let resultFormUpdated = { ...resultForm };
        resultFormUpdated.result[name].value = value;
        resultFormUpdated.result[name].valid = fieldStatus.valid;
        resultFormUpdated.result[name].touched = true;
        setResultForm(resultFormUpdated);
    }

    const onDateChanged = (value: any) => {
        let resultFormUpdated = { ...resultForm };
        resultFormUpdated.result.examDate.value = value;
        resultFormUpdated.result.examDate.valid = true;
        resultFormUpdated.result.examDate.touched = true;
        setResultForm(resultFormUpdated);
    }

    const getCurrentSections = (value: any) => {
        let currentSection: any = classList.item.find((it: any) => it._id === Number(value));
        currentSection = currentSection?.section?.map((it: any) => {
            return {
                _id: it.sectionId,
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

    const getStudents = (classId: any) => {
        const query = 'orgId=' + authState?.user?.orgId + '&classStandard=' + classId;
        getStudentDetails(query)
            .then((res: any) => {
                if (res.student) {
                    setStudentList(res.student);
                };
            })
    }

    const getResult = (examId: any) => {
        let query = 'orgId=' + authState?.user?.orgId + '&classId=' + resultForm.result.classId.value;
        query = query + '&subject=' + resultForm.result.subject.value + '&examId=' + examId;
        query = query + '&sessionYear=' + Utility.getSessionYear(new Date());
        ResultService.getResult(query)
            .then((res: any) => {
                if (res.data) {
                    setSavedResult(res.data);
                    if (res.data.length > 0) mapAvailableResult(res.data[0]);
                };
            })
    }

    const markedMarks = (e: any, student: any) => {
        let updatedMarks: any = [...marksDetails];
        let studentListUpdated: any = [...studentList];
        if (updatedMarks.length > 0) {
            const index = updatedMarks.findIndex((it: any) => it.studentId === student.studentId);
            if (index >= 0) {
                updatedMarks[index].obtained = e.target.value;
            } else {
                updatedMarks.push({
                    studentId: student.studentId,
                    name: student.firstName + ' ' + student.surName,
                    obtained: e.target.value
                });
            }
        } else {
            updatedMarks.push({
                studentId: student.studentId,
                name: student.firstName + ' ' + student.surName,
                obtained: e.target.value
            });
        }
        const index = studentListUpdated.findIndex((it: any) => it.studentId === student.studentId);
        if (index >= 0) {
            studentListUpdated[index].obtained = e.target.value;
            setStudentList(studentListUpdated);
        }
        setMarkDetails(updatedMarks);
    }

    const mapAvailableResult = (data: any) => {
        let updatedResult = { ...resultForm };
        updatedResult.result.totalMarks.value = data?.totalMarks;
        updatedResult.result.examDate.value = data?.examDate;
        mapMarksToStudents(data.marksDeatils);
        setResultForm(updatedResult);
    }

    const mapMarksToStudents = (marks: Array<any>) => {
        let updatedStudentList: any = [...studentList];

        updatedStudentList = updatedStudentList.map((student: any) => {
            const availMarks = marks.find((m: any) => m.studentId === student.studentId);
            if (availMarks) {
                student.obtained = availMarks.obtained;
            }
            return student;
        });

        setStudentList(updatedStudentList);
    }

    const save = () => {
        const report: any = {
            orgId: authState?.user?.orgId,
            classId: resultForm.result.classId.value,
            section: resultForm.result.section.value,
            subject: resultForm.result.subject.value,
            examId: resultForm.result.exam.value,
            examName: Utility.getValueById(ExamList.exams, resultForm.result.exam.value, 'id'),
            examDate: resultForm.result.examDate.value,
            totalMarks: resultForm.result.totalMarks.value,
            marksDeatils: marksDetails,
            sessionYear: Utility.getSessionYear(new Date()),
            teacherId: authState?.user?.username
        }

        if (savedResult.length > 0) {
            const k: any = [...savedResult];
            report._id = k[0]._id;
            ResultService.updateResult(report);
        } else {
            ResultService.saveResult(report);
        }
    }

    useEffect(() => {
    }, [])


    return (
        <section className="mx-auto w-full max-w-5xl">
            <div className="mb-6 text-center">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Create Exam Report</h2>
                <p className="mt-1 text-sm text-slate-500">Choose the class, subject and exam, then enter each student's obtained marks.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="grid grid-cols-12 gap-x-5 gap-y-5">
                    <div className="col-span-12 sm:col-span-6 md:col-span-4">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="classId">
                            {resultForm.result.classId.label}
                        </label>
                        <MSSelect
                            label={resultForm.result.classId.label}
                            options={classList.item}
                            value={resultForm.result.classId.value}
                            onChange={(event: React.ChangeEvent<{ value: string }>) => onDDChanged(event, resultForm.result.classId.name)}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-4">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="section">
                            {resultForm.result.section.label}
                        </label>
                        <MSSelect
                            label={resultForm.result.section.label}
                            options={sectionList}
                            value={resultForm.result.section.value}
                            disabled={sectionList.length === 0}
                            onChange={(event: React.ChangeEvent<{ value: string }>) => onDDChanged(event, resultForm.result.section.name)}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-4">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="subject">
                            {resultForm.result.subject.label}
                        </label>
                        <MSSelect
                            label={resultForm.result.subject.label}
                            options={subjectList}
                            value={resultForm.result.subject.value}
                            onChange={(event: React.ChangeEvent<{ value: string }>) => onDDChanged(event, resultForm.result.subject.name)}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-4">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="exam">
                            {resultForm.result.exam.label}
                        </label>
                        <MSSelect
                            label={resultForm.result.exam.label}
                            options={ExamList.exams}
                            value={resultForm.result.exam.value}
                            placeholder={resultForm.result.exam.placeholder}
                            onChange={(event: React.ChangeEvent<{ value: string }>) => onDDChanged(event, resultForm.result.exam.name)}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-4">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="totalMarks">
                            {resultForm.result.totalMarks.label}
                        </label>
                        <InputPage
                            label={resultForm.result.totalMarks.label}
                            value={resultForm.result.totalMarks.value}
                            name={resultForm.result.totalMarks.name}
                            onChange={inputChangeHandler}
                            placeholder={resultForm.result.totalMarks.placeholder}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-4">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="examDate">
                            {resultForm.result.examDate.label}
                        </label>
                        <InputPage type="date"
                            onChange={(event: any) => onDateChanged(event)}
                            value={resultForm.result.examDate.value}
                            label={resultForm.result.examDate.label}
                            validation={resultForm.result.examDate.validation}
                            placeholder={resultForm.result.examDate.placeholder}
                        />
                    </div>
                </div>
            </div>
            {
                studentList.length > 0 && resultForm.result.subject.value && resultForm.result.totalMarks.value &&
                <div className="mt-6">
                    <PageHeader cols={pageHeader} />
                    <div className="mt-3 space-y-3">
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
                                    <div className="col-span-12 sm:col-span-3 md:col-span-3">
                                        <InputPage
                                            type="number"
                                            name="obtained"
                                            label="Marks Obtained"
                                            value={student.obtained ? student.obtained : ''}
                                            placeholder="Enter marks"
                                            onChange={(value: any) => markedMarks({ target: { value } }, student)}
                                        />
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                    <div className="mt-6 flex items-center justify-center gap-3">
                        <ButtonPage
                            className="btn-primary"
                            onClick={save}
                            text={savedResult.length > 0 ? 'Update' : 'Save'}
                        />
                    </div>
                </div>
            }

        </section>
    )
}

export default Result;
