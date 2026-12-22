import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import MSButton from '../Shared/Form-Elements/Button';
import InputPage from '../Shared/Form-Elements/Input';
import RMBackButton from '../Shared/Form-Elements/BackButton';
import { authenticate } from '../../Services/auth/auth.service';
import { logout } from '../../store/actions/common/common.actions';
import ApiConfig, { ACCESS_TOKEN_KEY } from '../../Services/api.config';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { authenticationReqCompleted, authenticationReqFailed } from '../../store/actions/auth/auth.actions';
import { checkFormValidity } from '../../Shared/form-validator';

const Login = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const initLoginFormData = {
        data: {
            userName: {
                type: 'text',
                value: '',
                validation: {
                    required: true
                },
                valid: false,
                touched: false,
                placeholder: 'Enter Your User Name',
                name: 'userName',
                label: 'User Name'
            },
            password: {
                type: 'password',
                value: '',
                validation: {
                    required: true
                },
                valid: false,
                touched: false,
                placeholder: 'Enter Your Password',
                name: 'password',
                label: 'Password'
            },
        },
        valid: false
    }

    const [loginForm, setLoginForm] = useState(initLoginFormData);

    const inputChangeHandler = (value: any, name: string, fieldStatus: any) => {
        const updatedLoginForm: any = { ...loginForm };
        updatedLoginForm.data[name].value = value;
        updatedLoginForm.data[name].touched = true;
        updatedLoginForm.data[name].valid = fieldStatus.valid;
        updatedLoginForm.valid = checkFormValidity(updatedLoginForm.data)
        setLoginForm(updatedLoginForm);
    }

    const signIn = async () => {
        try {
            const token = btoa(`${loginForm.data.userName.value}:${loginForm.data.password.value}`);
            const resp: any = await authenticate(token)
            if (resp.success) {
                ApiConfig.setAuthToken(resp.token);
                dispatch(authenticationReqCompleted(
                    {
                        isAuthenticated: resp.success,
                        token: resp.token,
                        user:
                        {
                            name: resp.name,
                            role: resp.role,
                            userName: resp.userName,
                            orgId: resp.orgId,
                            orgName: resp.orgName
                        }
                    }
                ))
                navigate('/dashboard')
            }
        } catch (err) {
        }
    }

    useEffect( () => {
        if(location.state === 'logout') {
            sessionStorage.removeItem(ACCESS_TOKEN_KEY);
            dispatch(logout({message: 'You have been logged out successfully.'}));
            dispatch(authenticationReqFailed({isAuthenticated: false, user: null, token: null}))
        }
    }, [location, dispatch])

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
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Run your school on one connected platform.</h2>
                    <p className="mt-4 text-sm leading-relaxed text-white/80">
                        Admissions, attendance, fees, exams, homework and staff records, brought together in a single workspace built for education teams.
                    </p>
                    <ul className="mt-8 space-y-3 text-sm text-white/90">
                        <li className="flex items-center gap-3">
                            <span className="h-1.5 w-1.5 rounded-full bg-white"></span>Real-time dashboards for every role
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="h-1.5 w-1.5 rounded-full bg-white"></span>Fee tracking and financial reports
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="h-1.5 w-1.5 rounded-full bg-white"></span>Student, teacher and parent collaboration
                        </li>
                    </ul>
                </div>
                <p className="relative text-xs text-white/70">© EduLinka. Smart school management.</p>
            </div>
            <div className="flex items-center justify-center bg-slate-100 px-4 py-12 sm:px-6">
                <div className="w-full max-w-md">
                    <RMBackButton className="show-in-mb" style={{ display: 'none' }} onClick={() => navigate(-1)} />
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                        <div className="mb-8 text-center">
                            <h4 className="text-2xl font-bold tracking-tight text-slate-900">Sign In</h4>
                            <p className="mt-1 text-sm text-slate-500">Welcome back. Please sign in to continue.</p>
                        </div>
                        <form>
                            <div className="space-y-5">
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700">User Name</label>
                                    <InputPage
                                        placeholder={loginForm.data.userName.placeholder}
                                        onChange={inputChangeHandler}
                                        type={loginForm.data.userName.type}
                                        name={loginForm.data.userName.name}
                                        value={loginForm.data.userName.value}
                                        label={loginForm.data.userName.label}
                                        validation={loginForm.data.userName.validation}
                                        touched={loginForm.data.userName.touched}
                                        valid={loginForm.data.userName.valid}
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
                                    <InputPage
                                        placeholder={loginForm.data.password.placeholder}
                                        onChange={inputChangeHandler}
                                        type={loginForm.data.password.type}
                                        name={loginForm.data.password.name}
                                        value={loginForm.data.password.value}
                                        validation={loginForm.data.password.validation}
                                        touched={loginForm.data.password.touched}
                                        valid={loginForm.data.password.valid}
                                        label={loginForm.data.password.label}
                                    />
                                </div>
                            </div>
                            <div className="mt-8">
                                <MSButton
                                    className="w-full btn-primary"
                                    text="Sign In"
                                    onClick={signIn}
                                    type="button"
                                    disabled={!loginForm.valid}
                                />
                                <div className="mt-4 text-center">
                                    <NavLink to="/forgotpassword" className="text-sm font-semibold text-brand-600 transition hover:text-brand-700">Forgot Password</NavLink>
                                </div>
                                <div className="mt-6 border-t border-slate-100 pt-6 text-center">
                                    <div className="text-sm text-slate-500">If you dont have account, create new Account</div>
                                    <NavLink to="/signup" className="mt-2 inline-block text-sm font-semibold text-brand-600 transition hover:text-brand-700">Create Account</NavLink>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login;
