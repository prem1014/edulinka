import React, { useState } from 'react';
import { getOtp, getAndValidateOTP } from '../../Services/otp/otp.service';
import InputPage from '../Shared/Form-Elements/Input';
import MSButton from '../Shared/Form-Elements/Button';
import RMBackButton from '../Shared/Form-Elements/BackButton';
import { updatePassword } from '../../Services/auth/auth.service';
import { useNavigate } from 'react-router-dom';
import { checkFormValidity } from '../../Shared/form-validator';

const ForgotPassword = () => {
    const [show, setShow] = useState(false);
    const [showOTPInput, setOTPShow] = useState(false);
    const [isSamePassword, setIsSamePassword] = useState(false);
    const [otp, setOTP] = useState<any>(null);

    const navigate = useNavigate()

    const initSignUpForm = {
        data: {
            name: {
                value: '',
                label: 'User Name',
                validation: {
                    required: true
                },
                touched: false,
                valid: false,
                type: 'text',
                name: 'name',
                placeholder: 'Enter Your User Name or registered email id'
            },
            password: {
                value: '',
                validation: {
                    required: true
                },
                touched: false,
                valid: false,
                type: 'password',
                name: 'password',
                placeholder: 'Enter your new password'
            },
            cnfPassword: {
                value: '',
                validation: {
                    required: true
                },
                touched: false,
                valid: false,
                type: 'password',
                name: 'cnfPassword',
                placeholder: 'Confirm your new password'
            }
        },
        valid: false
    }
    const [signUpForm, setSignUpForm] = useState(initSignUpForm);

    const inputChangeHandler = (value: any, name: string, fieldStatus: any) => {
        const updatedSignUpForm: any = { ...signUpForm };
        updatedSignUpForm.data[name].value = value;
        updatedSignUpForm.data[name].touched = true;
        updatedSignUpForm.data[name].valid = fieldStatus.valid;
        if (name === updatedSignUpForm.data.cnfPassword.name) {
            setIsSamePassword(updatedSignUpForm.data.password.value === value);
        }
        updatedSignUpForm.valid = checkFormValidity(updatedSignUpForm.data)
        setSignUpForm(updatedSignUpForm);
    }

    const save = async () => {
        const data = {
            password: signUpForm.data.password.value,
            updatedDate: new Date().getTime(),
            otp: otp
        }
        const resp: any = await updatePassword(data, signUpForm.data.name.value);
        if (resp?.success) navigate('/login')
    }

    const generateOtp = async () => {
        const resp: any = await getOtp(signUpForm.data.name.value);
        if (resp.success) {
            setOTPShow(true)
        }
    }

    const validateOtp = async () => {
        const resp: any = await getAndValidateOTP(otp);
        if(resp.success) setShow(true)
    }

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
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Reset your password securely.</h2>
                    <p className="mt-4 text-sm leading-relaxed text-white/80">
                        Confirm your identity with a one time password and choose a new password for your EduLinka account.
                    </p>
                </div>
                <p className="relative text-xs text-white/70">© EduLinka. Smart school management.</p>
            </div>
            <div className="flex items-center justify-center bg-slate-100 px-4 py-12 sm:px-6">
                <div className="w-full max-w-md">
                    <RMBackButton className="show-in-mb" style={{ display: 'none' }} onClick={() => navigate(-1)} />
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                        <div className="mb-8 text-center">
                            <h4 className="text-2xl font-bold tracking-tight text-slate-900">Reset Password</h4>
                            <p className="mt-1 text-sm text-slate-500">Verify with an OTP, then set a new password.</p>
                        </div>
                        <form>
                            <div className="grid gap-5 sm:grid-cols-2 sm:items-end">
                                {
                                    !showOTPInput ?
                                        <>
                                            <div>
                                                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">User Name</label>
                                                <InputPage
                                                    placeholder={signUpForm.data.name.placeholder}
                                                    value={signUpForm.data.name.value}
                                                    type={signUpForm.data.name.type}
                                                    valid={signUpForm.data.name.valid}
                                                    touched={signUpForm.data.name.touched}
                                                    name={signUpForm.data.name.name}
                                                    validation={signUpForm.data.name.validation}
                                                    label={signUpForm.data.name.label}
                                                    onChange={inputChangeHandler}
                                                />
                                            </div>
                                            <div className="sm:pb-1">
                                                <MSButton
                                                    className="w-full btn-primary"
                                                    text="Get OTP"
                                                    onClick={generateOtp}
                                                    type="button"
                                                    disabled={!signUpForm.data.name.valid}
                                                />
                                            </div>
                                        </> : <>
                                            <div>
                                                <label htmlFor="otp" className="mb-1.5 block text-sm font-medium text-slate-700">OTP</label>
                                                <InputPage
                                                    placeholder={'Enter your 4 didgit otp here'}
                                                    value={otp}
                                                    type={'number'}
                                                    valid={otp}
                                                    touched={otp}
                                                    name={'otp'}
                                                    validation={{required: true}}
                                                    label={'OTP'}
                                                    onChange={(value: any) => setOTP(value)}
                                                />
                                            </div>
                                            <div className="sm:pb-1">
                                                <MSButton
                                                    className="w-full btn-primary"
                                                    text="Validate OTP"
                                                    onClick={validateOtp}
                                                    type="button"
                                                    disabled={!otp}
                                                />
                                            </div>
                                        </>
                                }
                            </div>
                            {
                                show &&
                                <div className="mt-6 space-y-5 border-t border-slate-100 pt-6">
                                    <div>
                                        <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
                                        <InputPage
                                            placeholder={signUpForm.data.password.placeholder}
                                            value={signUpForm.data.password.value}
                                            type={signUpForm.data.password.type}
                                            name={signUpForm.data.password.name}
                                            validation={signUpForm.data.password.validation}
                                            touched={signUpForm.data.password.touched}
                                            valid={signUpForm.data.password.valid}
                                            label={signUpForm.data.password.label}
                                            onChange={inputChangeHandler}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="cnfPassword" className="mb-1.5 block text-sm font-medium text-slate-700">Confirm Password</label>
                                        <InputPage
                                            placeholder={signUpForm.data.cnfPassword.placeholder}
                                            value={signUpForm.data.cnfPassword.value}
                                            type={signUpForm.data.cnfPassword.type}
                                            name={signUpForm.data.cnfPassword.name}
                                            validation={signUpForm.data.cnfPassword.validation}
                                            touched={signUpForm.data.cnfPassword.touched}
                                            valid={signUpForm.data.cnfPassword.valid}
                                            label={signUpForm.data.cnfPassword.label}
                                            onChange={inputChangeHandler}
                                        />
                                        {
                                            !isSamePassword && signUpForm.data.cnfPassword.touched &&
                                            <div className="mt-1.5 text-sm text-rose-600"><span>Please enter same password</span></div>
                                        }
                                    </div>
                                    <div>
                                        <MSButton
                                            className="w-full btn-primary"
                                            text="Update"
                                            onClick={save}
                                            type="button"
                                            disabled={!isSamePassword || !signUpForm.valid}
                                        />
                                    </div>
                                </div>
                            }
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ForgotPassword;
