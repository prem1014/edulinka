import React, { useEffect, useState } from 'react'
import ButtonPage from '../../Shared/Form-Elements/Button';
import InputPage from '../../Shared/Form-Elements/Input';
import IFormField from '../../Shared/interface/form-field';
import MSSelect from '../../Shared/Form-Elements/DropDown.component';
import * as Uitility from '../../../Shared/Utils/Utility';
import SubjectService from '../../../Services/subject/subject.service';
import * as FormValidation from '../../../Shared/form-validator';
import classList from '../../../data/classList.json';
import { useSelector } from 'react-redux';
import RMPlusButton from '../../Shared/Form-Elements/PlusButton';
import RMMinusButton from '../../Shared/Form-Elements/MinusButton';

interface ISubject {
    [name: string]: IFormField;
    marks: IFormField;
    classId: IFormField
}

interface ISubjectForm {
    subject: ISubject,
    valid: boolean
}

interface IProps {
    student?: any;
    studentSearchPending?: any
}

const AddSubject: React.FC<IProps> = (props: IProps) => {
    const authState = useSelector((state: any) => state.auth);
    const [subjectList, setSubjectList] = useState([{ name: '', marks: '' }]);
    const subjectFormInit: ISubjectForm = {
        subject: {
            name: {
                type: 'text',
                name: 'name',
                value: '',
                valid: false,
                touched: false,
                label: 'Subject name',
                placeholder: 'Enter subject name',
                validation: {
                    required: true,
                    message: ''
                }
            },
            marks: {
                type: 'number',
                name: 'marks',
                value: '',
                valid: false,
                touched: false,
                placeholder: 'Enter maximum marks',
                label: 'Maximum marks',
                validation: {
                    required: true,
                    message: ''
                }
            },
            classId:
            {
                type: 'select',
                name: 'classStandard',
                value: '',
                valid: false,
                touched: false,
                label: 'Select class standard',
                validation: {
                    required: true,
                    message: ''
                }
            }
        },
        valid: false
    }

    const [subjectForm, setSubjectForm] = useState(subjectFormInit);

    const save = () => {
        const subject = {
            orgId: authState?.user?.orgId,
            classId: subjectForm.subject.classId.value,
            item: subjectList,
            date: Uitility.convertDateToString(new Date()),
            sessionYear: Uitility.getSessionYear(new Date())
        }

        SubjectService.saveSubject(subject);
    }

    const handleInputChange = (e: any, type: string, fieldStatus: any, index: number) => {
        const value = e;
        let subjectFormUpdated = { ...subjectForm };
        let subjectListUpdated: Array<any> = [...subjectList];
        subjectFormUpdated.subject[type].value = value;
        subjectFormUpdated.subject[type].valid = fieldStatus.valid;
        subjectFormUpdated.subject[type].touched = true;
        subjectFormUpdated.valid = FormValidation.checkFormValidity(subjectFormUpdated.subject);
        subjectListUpdated[index][type] = value;
        setSubjectList(subjectListUpdated);
        setSubjectForm(subjectFormUpdated);
    }

    const onDDChanged = (value: any) => {
        let subjectFormUpdated = { ...subjectForm };
        subjectFormUpdated.subject.classId.value = value;
        subjectFormUpdated.subject.classId.valid = true;
        subjectFormUpdated.subject.classId.touched = true;
        setSubjectForm(subjectFormUpdated);
        getSubjectList();
    }

    const getSubjectList = () => {
        const query = 'orgId=' + authState?.user?.orgId + '&classId=' + subjectForm.subject.classId.value;
        SubjectService.getSubject(query)
            .then((res: any) => {
                if (res.data?.length > 0) {
                    setSubjectList(res.data[0].item);
                }
            })
    }

    const add = (i: number) => {
        let subjectListUpdated = [...subjectList];
        subjectListUpdated.push({ name: '', marks: '' });
        setSubjectList(subjectListUpdated);
    }

    const remove = (i: number) => {
        if(subjectList.length === 1) return;
        let subjectListUpdated = [...subjectList];
        subjectListUpdated.splice(i, 1);
        setSubjectList(subjectListUpdated);
    }

    useEffect(() => {
    }, []);

    return (
        <section className="mx-auto w-full max-w-5xl">
            <div className="mb-6 text-center">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Add Subjects</h2>
                <p className="mt-1 text-sm text-slate-500">Configure the subjects and maximum marks for a class standard.</p>
            </div>
            <form
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                onSubmit={(e) => e.preventDefault()}
            >
                <div className="grid grid-cols-12 gap-x-5 gap-y-5">
                    <div className="col-span-12 sm:col-span-6 md:col-span-6">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="classStandard">
                            {subjectForm.subject.classId.label}
                        </label>
                        <MSSelect
                            label={subjectForm.subject.classId.label}
                            options={classList.item}
                            value={subjectForm.subject.classId.value}
                            onChange={onDDChanged}
                        />
                    </div>
                </div>
                <div className="mt-6 space-y-4">
                    {
                        subjectList.length > 0 && subjectList.map((sub: any, i: number) => (
                            <div
                                key={i}
                                className="grid grid-cols-12 items-end gap-x-5 gap-y-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
                            >
                                <div className="col-span-12 sm:col-span-5 md:col-span-5">
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="name">
                                        {subjectForm.subject.name.label}
                                    </label>
                                    <InputPage
                                        label={subjectForm.subject.name.label}
                                        onChange={handleInputChange}
                                        valid={subjectForm.subject.name.valid}
                                        value={subjectList[i].name}
                                        touched={subjectForm.subject.name.touched}
                                        type={subjectForm.subject.name.type}
                                        name={subjectForm.subject.name.name}
                                        index={i}
                                        placeholder={subjectForm.subject.name.placeholder}
                                    />
                                </div>
                                <div className="col-span-12 sm:col-span-5 md:col-span-5">
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="marks">
                                        {subjectForm.subject.marks.label}
                                    </label>
                                    <InputPage
                                        label={subjectForm.subject.marks.label}
                                        onChange={handleInputChange}
                                        valid={subjectForm.subject.marks.valid}
                                        value={subjectList[i].marks}
                                        touched={subjectForm.subject.marks.touched}
                                        type={subjectForm.subject.marks.type}
                                        name={subjectForm.subject.marks.name}
                                        index={i}
                                        placeholder={subjectForm.subject.marks.placeholder}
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
                    <ButtonPage className="btn-primary" onClick={save} disabled={!subjectList[0].marks} text="Save" />
                </div>
            </form>
        </section>
    )
}
export default AddSubject;
