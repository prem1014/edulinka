import React, { useEffect, useState } from 'react'
import ButtonPage from '../../Shared/Form-Elements/Button';
import InputPage from '../../Shared/Form-Elements/Input';
import IFormField from '../../Shared/interface/form-field';
import MSSelect from '../../Shared/Form-Elements/DropDown.component';
import * as Uitility from '../../../Shared/Utils/Utility';
import HomeWorkService from '../../../Services/homework/homework.service';
import SubjectService from '../../../Services/subject/subject.service';
import * as FormValidation from '../../../Shared/form-validator';
import classList from '../../../data/classList.json';
import { useSelector } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlusCircle, faMinusCircle } from '@fortawesome/free-solid-svg-icons';
import MSTextArea from '../../Shared/Form-Elements/TextArea.component';
import { ClipboardCheck } from 'lucide-react';

interface IHomeWork {
    [title: string]: IFormField;
    description: IFormField;
    classId: IFormField
    subject: IFormField;
    date: IFormField
}

interface IHomwWorkForm {
    homework: IHomeWork,
    valid: boolean
}


const HomeWork: React.FC = () => {
    const authState = useSelector((state: any) => state.auth);
    const [assignmentList, setAssignmentList] = useState([{ title: '', description: '' }]);
    const [existingHomeWork, setExistingHomeWork] = useState<any>('');
    const homeWorkFormInit: IHomwWorkForm = {
        homework: {
            title: {
                type: 'text',
                name: 'title',
                value: '',
                valid: false,
                touched: false,
                label: 'Assignment Title',
                placeholder: 'Enter Title',
                validation: {
                    required: true,
                    message: ''
                }
            },
            description: {
                type: 'textarea',
                name: 'description',
                value: '',
                valid: false,
                touched: false,
                placeholder: 'Enter Description',
                label: 'Assignment Description',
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
                label: 'Class standard',
                placeholder: 'Select class',
                options: [...classList.item],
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
                label: 'Subject',
                placeholder: 'Select Subject',
                options: [],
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
                placeholder: 'Select Date',
                validation: {
                    required: true,
                    message: ''
                }
            }
        },
        valid: false
    }

    const [homeWorkForm, setHomeWorkForm] = useState(homeWorkFormInit);

    const save = () => {
        const homework = {
            orgId: authState?.user?.orgId,
            classId: homeWorkForm.homework.classId.value,
            subjectId: homeWorkForm.homework.subject.value,
            item: assignmentList,
            date: Uitility.convertDateToString(new Date(homeWorkForm.homework.date.value)),
            sessionYear: Uitility.getSessionYear(new Date()),
            homeWorkId: existingHomeWork ? existingHomeWork.homeWorkId : `HMW-${Math.floor(100000 + Math.random() * 900000)}`
        }

        HomeWorkService.saveHomeWork(homework);
    }

    const handleInputChange = (e: any, type: string, fieldStatus: any, index: number) => {
        const value = e;
        let homeWorkFormUpdated = { ...homeWorkForm };
        let assignmentListUpdated: Array<any> = [...assignmentList];
        homeWorkFormUpdated.homework[type].value = value;
        homeWorkFormUpdated.homework[type].valid = fieldStatus.valid;
        homeWorkFormUpdated.homework[type].touched = true;
        homeWorkFormUpdated.valid = FormValidation.checkFormValidity(homeWorkFormUpdated.homework);
        assignmentListUpdated[index][type] = value;
        setAssignmentList(assignmentListUpdated);
        setHomeWorkForm(homeWorkFormUpdated);
        if (type === homeWorkFormUpdated.homework.date.name) {
            getHomeWorkDetails();
        }
    }

    const onDDChanged = (value: any, type: string, fieldStatus: any, index: number) => {
        let homeWorkFormUpdated = { ...homeWorkForm };
        homeWorkFormUpdated.homework[type].value = value;
        homeWorkFormUpdated.homework[type].valid = fieldStatus.valid;
        homeWorkFormUpdated.homework[type].touched = true;
        setHomeWorkForm(homeWorkFormUpdated);
        if (type === homeWorkFormUpdated.homework.classId.name && value) {
            getSubjectList(value);
        }
        getHomeWorkDetails();
    }

    const getSubjectList = (classId: string) => {
        const query = 'orgId=' + authState?.user?.orgId + '&classId=' + classId;
        SubjectService.getSubject(query)
            .then((res: any) => {
                if (res.data?.length > 0) {
                    let homeWorkFormUpdated = { ...homeWorkForm };
                    homeWorkFormUpdated.homework.subject.options = res.data[0].item;
                    setHomeWorkForm(homeWorkFormUpdated);
                }
            })
    }

    const add = (i: number) => {
        let assignmentListUpdated = [...assignmentList];
        assignmentListUpdated.push({ title: '', description: '' });
        setAssignmentList(assignmentListUpdated);
    }

    const remove = (i: number) => {
        if (assignmentList.length === 1) return;
        let assignmentListUpdated = [...assignmentList];
        assignmentListUpdated.splice(i, 1);
        setAssignmentList(assignmentListUpdated);
    }

    const getHomeWorkDetails = async () => {
        const { homework } = homeWorkForm;
        if (homework.classId.value && homework.subject.value && homework.date.value) {
            const query = `orgId=${authState?.user?.orgId}&classId=${homework.classId.value}`;
            const resp: any = await HomeWorkService.getHomeWork(query);
            if (resp.success) {
                setExistingHomeWork(resp.data[0]);
                setAssignmentList(resp.data[0].item);
            }
        }
    }

    return (
        <section className="mx-auto w-full max-w-5xl">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                        <ClipboardCheck className="h-5 w-5" />
                    </span>
                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Create Home Work</h2>
                        <p className="mt-1 text-sm text-slate-500">Pick a class, subject and date, then add the assignments for the day.</p>
                    </div>
                </div>
                {existingHomeWork && (
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                        Editing {existingHomeWork.homeWorkId}
                    </span>
                )}
            </div>
            <form className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="grid grid-cols-12 gap-x-5 gap-y-5">
                    <div className="col-span-12 sm:col-span-4 md:col-span-4">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">{homeWorkForm.homework.classId.label}</label>
                        <MSSelect
                            label={homeWorkForm.homework.classId.label}
                            options={homeWorkForm.homework.classId.options}
                            value={homeWorkForm.homework.classId.value}
                            name={homeWorkForm.homework.classId.name}
                            placeholder={homeWorkForm.homework.classId.placeholder}
                            onChange={onDDChanged}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-4 md:col-span-4">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">{homeWorkForm.homework.subject.label}</label>
                        <MSSelect
                            label={homeWorkForm.homework.subject.label}
                            options={homeWorkForm.homework.subject.options}
                            value={homeWorkForm.homework.subject.value}
                            name={homeWorkForm.homework.subject.name}
                            placeholder={homeWorkForm.homework.subject.placeholder}
                            onChange={onDDChanged}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-4 md:col-span-4">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">{homeWorkForm.homework.date.label}</label>
                        <InputPage type={homeWorkForm.homework.date.type}
                            onChange={onDDChanged}
                            value={homeWorkForm.homework.date.value}
                            label={homeWorkForm.homework.date.label}
                            name={homeWorkForm.homework.date.name}
                            validation={homeWorkForm.homework.date.validation}
                        />
                    </div>
                </div>
                <div className="mt-6 space-y-5 border-t border-slate-100 pt-6">
                    {
                        assignmentList.length > 0 && assignmentList.map((sub: any, i: number) => (
                            <div className="grid grid-cols-12 gap-x-5 gap-y-3" key={i}>
                                <div className="col-span-12 md:col-span-5">
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700">{homeWorkForm.homework.title.label}</label>
                                    <InputPage
                                        label={homeWorkForm.homework.title.label}
                                        onChange={handleInputChange}
                                        valid={homeWorkForm.homework.title.valid}
                                        value={assignmentList[i].title}
                                        touched={homeWorkForm.homework.title.touched}
                                        type={homeWorkForm.homework.title.type}
                                        name={homeWorkForm.homework.title.name}
                                        index={i}
                                        placeholder={homeWorkForm.homework.title.placeholder}
                                    />
                                </div>
                                <div className="col-span-12 md:col-span-5">
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700">{homeWorkForm.homework.description.label}</label>
                                    <MSTextArea
                                        label={homeWorkForm.homework.description.label}
                                        onChange={handleInputChange}
                                        valid={homeWorkForm.homework.description.valid}
                                        value={assignmentList[i].description}
                                        touched={homeWorkForm.homework.description.touched}
                                        type={homeWorkForm.homework.description.type}
                                        name={homeWorkForm.homework.description.name}
                                        index={i}
                                        placeholder={homeWorkForm.homework.description.placeholder}
                                    />
                                </div>
                                <div className="col-span-12 flex items-end justify-center gap-4 md:col-span-2">
                                    <button
                                        type="button"
                                        onClick={() => add(i)}
                                        title="Add assignment"
                                        className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600 transition hover:bg-emerald-100"
                                    >
                                        <FontAwesomeIcon icon={faPlusCircle} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => remove(i)}
                                        title="Remove assignment"
                                        className={
                                            assignmentList.length > 1
                                                ? 'grid h-10 w-10 place-items-center rounded-xl bg-rose-50 text-rose-600 transition hover:bg-rose-100'
                                                : 'grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-400'
                                        }
                                    >
                                        <FontAwesomeIcon icon={faMinusCircle} />
                                    </button>
                                </div>
                            </div>
                        ))
                    }
                </div>
                <div className="mt-8 flex items-center justify-end border-t border-slate-100 pt-6">
                    <ButtonPage className="btn-primary" onClick={save} disabled={!assignmentList[0].description}>Save</ButtonPage>
                </div>
            </form>
        </section>
    )
}
export default HomeWork;
