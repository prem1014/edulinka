import React, { useEffect, useState } from 'react';
import { getOrg } from '../../Services/org/org.service';
import InputPage from '../Shared/Form-Elements/Input';
import MSButton from '../Shared/Form-Elements/Button';
import RMBackButton from '../Shared/Form-Elements/BackButton';
import { signup } from '../../Services/auth/auth.service';
import { useNavigate } from 'react-router-dom';
import { getStudentDetails } from '../../Services/student/student.service';
import AppEnum from '../../app-enums/constant.enum';
import { getTeachers } from '../../Services/teacher/teacher.service';

const RMSignUp = () => {
    const orgInit: any = null;
    const [org, setOrg] = useState(orgInit);
    const [students, setStudents] = useState<any>([]);
    const [teachers, setTeachers] = useState<any>([]);
    const [show, setShow] = useState(false);
    const [selectedOrg, setSelectedOrg] = useState(orgInit);
    const [isSamePassword, setIsSamePassword] = useState(false);
    const navigate = useNavigate()

    const initSignUpForm: any = {
        data: {
            id: {
                value: '',
                validation: {
                    required: true
                },
                touched: false,
                valid: false,
                type: 'text',
                name: 'id',
                placeholder: 'Enter your Employee Id, Student Id or School Id'
            },
            name: {
                value: '',
                validation: {
                    required: true
                },
                touched: false,
                valid: false,
                type: 'text',
                name: 'name'
            },
            password: {
                value: '',
                validation: {
                    required: true
                },
                touched: false,
                valid: false,
                type: 'password',
                name: 'password'
            },
            cnfPassword: {
                value: '',
                validation: {
                    required: true
                },
                touched: false,
                valid: false,
                type: 'password',
                name: 'cnfPassword'
            }
        }
    }
    const [signUpForm, setSignUpForm] = useState(initSignUpForm);

    const getOrgDetails = async () => {
        const resp = await getOrg();
        setOrg(resp)
    }

    const getStudents = async () => {
        const resp: any = await getStudentDetails();
        setStudents(resp.student)
    }

    const getTeacherList = async () => {
        const resp: any = await getTeachers();
        setTeachers(resp.data)
    }

    const inputChangeHandler = (value: any, name: string) => {
        const updatedSignUpForm: any = { ...signUpForm };
        updatedSignUpForm.data[name].value = value;
        updatedSignUpForm.data[name].touched = true;
        if(name === updatedSignUpForm.data.id.name) {
            if(value.includes('ST')) {
                setSelectedOrg(students?.find( (o: any) => o.studentId === value));
            } else if(value.includes('TE')) {
                setSelectedOrg(teachers?.find( (o: any) => o.teacherId === value));
            } else {
                setSelectedOrg(org?.data?.find( (o: any) => o.orgId === value));
            }
        }
        if(name === updatedSignUpForm.data.cnfPassword.name) {
            setIsSamePassword(updatedSignUpForm.data.password.value === value);
        }
        setSignUpForm(updatedSignUpForm);
    }

    const onBlurHandler = () => {
        setShow(true);
    }

    const save = async () => {
        let userName = selectedOrg.orgId;
        if(selectedOrg.role === AppEnum.ROLE_STUDENT) userName = selectedOrg.studentId;
        else if(selectedOrg.role === AppEnum.ROLE_TEACHER) userName = selectedOrg.teacherId;
        const data = {
            userName: userName,
            email: selectedOrg.email,
            role: selectedOrg.role,
            password: signUpForm.data.password.value,
            date: new Date().getTime(),
            mobile: selectedOrg.mobileNo,
            name: selectedOrg.role === AppEnum.ROLE_STUDENT|| selectedOrg.role === AppEnum.ROLE_TEACHER ? `${selectedOrg?.firstName} ${selectedOrg?.surName}`  : selectedOrg.name,
            orgName: selectedOrg.name,
            orgId: selectedOrg.orgId
        }

        console.log(data);
        const resp: any = await signup(data);
        if(resp?.success) navigate('/login')
    }

    useEffect(() => {
        getOrgDetails();
        getStudents();
        getTeacherList();
    }, []);

    return (
        <div className="grid min-h-screen lg:grid-cols-2">
            <div className="relative hidden overflow-hidden bg-brand-700 lg:flex lg:flex-col lg:justify-between bg-linear-to-br bg-gradient-to-br from-brand-700 via-brand-600 to-accent-500 p-12 text-white">
                <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-white/10 blur-3xl"></div>
                <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 translate-x-1/3 translate-y-1/3 rounded-full bg-accent-500/30 blur-3xl"></div>
                <div className="relative">
                    <div className="inline-flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-lg font-bold shadow-xs backdrop-blur">E</span>
                        <span className="text-xl font-bold tracking-tight">EduLinka</span>
                    </div>
                </div>
                <div className="relative max-w-md">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">One account for your whole campus.</h2>
                    <p className="mt-4 text-sm leading-relaxed text-white/80">
                        Register with your school, student or employee id to activate your EduLinka workspace and start collaborating right away.
                    </p>
                    <ul className="mt-8 space-y-3 text-sm text-white/90">
                        <li className="flex items-center gap-3">
                            <span className="h-1.5 w-1.5 rounded-full bg-white"></span>Secure approval based sign up
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="h-1.5 w-1.5 rounded-full bg-white"></span>Roles for admins, teachers and students
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="h-1.5 w-1.5 rounded-full bg-white"></span>Free registration for schools
                        </li>
                    </ul>
                </div>
                <p className="relative text-xs text-white/70">© EduLinka. Smart school management.</p>
            </div>
            <div className="flex items-center justify-center bg-slate-100 px-4 py-12 sm:px-6">
                <div className="w-full max-w-md">
                    <RMBackButton className="show-in-mb" style={{display: 'none'}} onClick={() => navigate(-1)} />
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                        <div className="mb-8 text-center">
                            <h4 className="text-2xl font-bold tracking-tight text-slate-900">Sign Up</h4>
                            <p className="mt-1 text-sm text-slate-500">Find your record and set a password.</p>
                        </div>
                        <form>
                            {
                                show &&
                                <div className="mb-6">
                                    {
                                        selectedOrg && selectedOrg.status?.toLowerCase() === 'pending' &&
                                        <h5 className="rounded-xl bg-amber-50 px-4 py-3 text-center text-sm font-semibold text-amber-600">Records Found. It is pending for approval</h5>
                                    }
                                    {
                                        (selectedOrg && selectedOrg.status?.toLowerCase() === 'approved') || (selectedOrg && selectedOrg.role === 'Student') &&
                                        <h5 className="rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-600">Records Found. You can sign up now</h5>
                                    }
                                    {
                                        !selectedOrg &&
                                        <h5 className="rounded-xl bg-rose-50 px-4 py-3 text-center text-sm font-semibold text-rose-600">No Records Found. Please enter correct id</h5>
                                    }
                                </div>
                            }
                            <div className="space-y-5">
                                <div>
                                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">Id</label>
                                    <InputPage
                                        placeholder={signUpForm.data.id.placeholder}
                                        value={signUpForm.data.id.value}
                                        type={signUpForm.data.id.type}
                                        name={signUpForm.data.id.name}
                                        onBlur={onBlurHandler}
                                        onChange={(value: any) => inputChangeHandler(value, signUpForm.data.id.name)}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">Name</label>
                                    <InputPage
                                        placeholder={signUpForm.data.name.placeholder}
                                        value={selectedOrg?.name || ( selectedOrg && `${selectedOrg?.firstName} ${selectedOrg?.surName}` )}
                                        type={signUpForm.data.name.type}
                                        name={signUpForm.data.name.name}
                                        readOnly={true}
                                        disabled={true}
                                        onChange={() => {}}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
                                    <InputPage
                                        placeholder={signUpForm.data.password.placeholder}
                                        value={signUpForm.data.password.value}
                                        type={signUpForm.data.password.type}
                                        name={signUpForm.data.password.name}
                                        disabled={selectedOrg?.status?.toLowerCase() === 'pending'}
                                        onChange={(value: any) => inputChangeHandler(value, signUpForm.data.password.name)}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="cnfPassword" className="mb-1.5 block text-sm font-medium text-slate-700">Confirm Password</label>
                                    <InputPage
                                        placeholder={signUpForm.data.cnfPassword.placeholder}
                                        value={signUpForm.data.cnfPassword.value}
                                        type={signUpForm.data.cnfPassword.type}
                                        name={signUpForm.data.cnfPassword.name}
                                        disabled={selectedOrg?.status?.toLowerCase() === 'pending'}
                                        onChange={(value: any) => inputChangeHandler(value, signUpForm.data.cnfPassword.name)}
                                    />
                                    {
                                        !isSamePassword && signUpForm.data.cnfPassword.touched &&
                                        <div className="mt-1.5 text-sm text-rose-600"><span>Please enter same password</span></div>
                                    }
                                </div>
                            </div>
                            <div className="mt-8">
                                <MSButton
                                    className="w-full btn-primary"
                                    text="Save"
                                    onClick={save}
                                    type="button"
                                    disabled={selectedOrg?.status?.toLowerCase() === 'pending' || !isSamePassword}
                                />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RMSignUp;
