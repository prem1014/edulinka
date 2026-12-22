import React, { useEffect, useState } from 'react'
import ButtonPage from '../../Shared/Form-Elements/Button';
import InputPage from '../../Shared/Form-Elements/Input';
import IFormField from '../../Shared/interface/form-field';
import MSSelect from '../../Shared/Form-Elements/DropDown.component';
import feeStructureType from '../../../data/feeStructureType.json';
import * as Uitility from '../../../Shared/Utils/Utility';
import FeeService from '../../../Services/fee/fee.service';
import MSDataGrid from '../../Shared/Data-Grid/Data-Grid.component';
import { useSelector } from 'react-redux';
import { getStudentDetails } from '../../../Services/student/student.service';
import Print from '../../../Shared/Utils/Print';
import { getOrg } from '../../../Services/org/org.service';

interface ISubmitFeeForm {
    [studentId: string]: IFormField;
    paid: IFormField;
    balance: IFormField;
    month: IFormField;
    feeType: IFormField;
}

interface IProps {
    student?: any;
    studentSearchPending?: any
}

const AddStudentFee: React.FC<IProps> = (props: IProps) => {
    const authState = useSelector((state: any) => state.auth);
    const [feeList, setFeeList] = useState<Array<any>>([]);
    const [dues, setDues] = useState(0);
    const [student, setStudent] = useState<Array<any>>([]);
    const [feeStructure, setFeeStructure] = useState([{ feeType: '', value: '', discount: '', name: '', feeFrequency: '' }]);
    const [updatedDueAmount, setUpdatedDueAmount] = useState<any>({});
    const [feeFrequency, setFeeFrequency] = useState('');
    const [valid, setValid] = useState(false);

    const submitFeeFormInit: ISubmitFeeForm = {
        studentId: {
            type: 'text',
            name: 'studentId',
            value: '',
            valid: false,
            touched: false,
            label: 'Student Id',
            placeholder: 'Enter Student Id'
        },
        feeType: {
            type: 'select',
            name: 'feeType',
            value: '',
            valid: false,
            touched: false,
            label: 'Fee Type',
            placeholder: 'Select Fee Type',
            options: [...feeStructureType]
        },
        paid: {
            type: 'number',
            name: 'paid',
            value: '',
            valid: false,
            touched: false,
            label: 'Enter Amount'
        },
        balance: {
            type: 'text',
            name: 'balance',
            value: '',
            valid: false,
            touched: false,
            label: 'Balance amount',
            disabled: true,
            placeholder: 'Balance amount'
        },
        month: {
            type: 'select',
            name: 'month',
            value: '',
            valid: false,
            touched: false,
            label: 'Month'
        }
    };

    const [submitFeeForm, setSubmitFeeForm] = useState(submitFeeFormInit);

    const save = () => {
        const feeDeatils = {
            orgId: authState?.user?.orgId,
            studentId: student[0].studentId,
            status: 'Paid',
            month: feeFrequency === 'yf' ? 'Apr-March' : submitFeeForm.month.value,
            date: Uitility.convertDateToString(new Date()),
            total: totalAmountDues(),
            paid: submitFeeForm.paid.value,
            due: submitFeeForm.balance.value,
            sessionYear: Uitility.getSessionYear(new Date()),
            mobile: student[0].mobile,
            isDueAmountPaid: Number(submitFeeForm.balance.value) ? false : true,
            paymentId: 'PAY_TRAC' + Math.floor(100000 + Math.random() * 900000),
            feeFrequency: feeFrequency,
            feeType: submitFeeForm.feeType.value
        }
        FeeService.saveFee(feeDeatils)
    }

    const handleInputChange = (e: any, type: string) => {
        const value = e;
        let SubmitFeeFormUpdated = { ...submitFeeForm };
        SubmitFeeFormUpdated[type].value = value;
        SubmitFeeFormUpdated[type].valid = true;
        SubmitFeeFormUpdated[type].touched = true;
        if (type === SubmitFeeFormUpdated.paid.name) {
            SubmitFeeFormUpdated.balance.value = (Number(totalAmountDues()) - Number(value)).toString();
        }
        setSubmitFeeForm(SubmitFeeFormUpdated);
    }

    const onDDChanged = (value: string) => {
        let submitFeeFormUpdated = { ...submitFeeForm };
        submitFeeFormUpdated.month.value = value;
        submitFeeFormUpdated.month.valid = true;
        submitFeeFormUpdated.month.touched = true;

        setSubmitFeeForm(submitFeeFormUpdated);
    }

    const search = async () => {
        const filter = 'studentId=' + submitFeeForm.studentId.value;
        //props?.studentSearchPending(filter);
        const resp: any = await getStudentDetails(filter);
        setStudent(resp.student)
        getFeeStructureDetails(resp?.student[0]?.classStandard);
        getFee(submitFeeForm.studentId.value, submitFeeForm.feeType.value);
    }

    const isCurrentMonthPaymentDone = () => {
        if (feeList.length > 0) {
            const feeForCurrentSession = feeList.filter((d: any) => d.sessionYear === Uitility.getSessionYear(new Date()));
            const m = Uitility.getMonthFromTimeStamp(new Date().getTime());
            const currentMonth = Uitility.getMonthNameByValue(m === 0 ? 12 : m);
            const currentMonthFee = feeForCurrentSession?.find((cmf: any) => cmf.month === currentMonth);
            return currentMonthFee ? true : false;
        }
    }

    const getFee = (studentId: string, feeType: string) => {
        const query = 'orgId=' + authState?.user?.orgId + '&studentId=' + studentId + '&feeType=' + feeType;
        FeeService.getFee(query)
            .then((res: any) => {
                setFeeList(res.data);
                setDues(getPrevBalance(res.data));
            })
    }

    const getFeeStructureDetails = async (classId: string) => {
        const query = `orgId=${authState?.user?.orgId}&sessionYear=${Uitility.getSessionYear(new Date())}&classId=${classId}`;
        const resp = await FeeService.getFeeStructure(query);
        if (resp.data?.length > 0) setFeeStructure(resp.data[0].feeStructure);
    }

    const getPrevBalance = (fee: Array<any>) => {
        let dues = 0;
        fee?.forEach((d) => {
            if (!d.isDueAmountPaid) {
                dues = dues + Number(d.due);
            }
        });

        let isDue = true;
        if (student.length > 0) {
            Uitility.getMonthList().forEach((m) => {
                const monthFee = fee?.filter((k) => k.month === m.name);
                let paid = monthFee.map((mf) => mf.paid);
                if (paid.length > 1) {
                    paid = paid.reduce((a, b) => a + b);
                } else {
                    paid = paid[0];
                }
                if (Number(paid) === Number(getMonthlyFee())) {
                    isDue = false;
                } else {
                    isDue = true;
                }
            })
        }
        return isDue ? dues : 0;
    }

    const download = async () => {
        const resp: any = await getOrg(`orgId=${authState.user?.orgId}`);

        if (resp.success) {
            const data = {
                orgDetails: resp.data[0],
                ...student[0],
                feeDetails: feeList,
                feeFrequency: feeFrequency === 'yf' ? 'Yearly' : feeFrequency === 'qf' ? 'Quarterly' : 'Monthly'
            }
            Print.feeReceipt(data)
        }
    }

    const getMonthlyFee = () => {
        return feeStructure.find((fs) => (fs.feeFrequency === 'mf' && fs.feeType === submitFeeForm.feeType.value))?.value;
    }

    const getQuarterlyFee = () => {
        const fee = feeStructure.find((fs) => (fs.feeFrequency === 'qf' && fs.feeType === submitFeeForm.feeType.value))?.value;
        return fee ? fee : '';
    }

    const getYearlyFee = () => {
        return feeStructure.find((fs) => (fs.feeFrequency === 'yf' && fs.feeType === submitFeeForm.feeType.value))?.value;
    }

    const totalAmountDues = () => {
        if (feeFrequency === 'mf') {
            return getMonthlyFeeDues();
        } else if (feeFrequency === 'qf') {
            return getQuarterlyFeeDues();
        } else {
            return getYearlyFeeDues();
        }
    }

    const getMonthlyFeeDues = () => {
        if (feeFrequency === 'mf') {
            let paid = 0;
            feeList.forEach((fl: any) => {
                paid = paid + Number(fl.paid);
            });
            return Number(getMonthlyFee()) * 12 - paid;
        }
        return 0;
    }

    const getQuarterlyFeeDues = () => {
        if (feeFrequency === 'qf') {
            let paid = 0;
            feeList.forEach((fl: any) => {
                paid = paid + Number(fl.paid);
            });
            return Number(getQuarterlyFee()) * 4 - paid;
        }
        return 0;
    }

    const getYearlyFeeDues = () => {
        if (feeFrequency === 'yf') {
            let paid = 0;
            feeList.forEach((fl: any) => {
                paid = paid + Number(fl.paid);
            });
            return Number(getYearlyFee()) - paid;
        }
        return 0;
    }

    const onDueAmounChanged = async (value: any, row: any) => {
        // lodash cloneDeep is unavailable in the new stack; a JSON clone keeps the same deep-copy semantics.
        const updatedFeeList: any = JSON.parse(JSON.stringify(feeList));
        const feeFound: any = updatedFeeList.find((fs: any) => fs._id === row._id);
        feeFound.due = Number(feeFound.due) - Number(value);
        feeFound.paid = value;
        feeFound.isDueAmountPaid = feeFound.due ? false : true;
        if (feeFound) setUpdatedDueAmount(feeFound);
    }

    const updateDueAmount = async () => {
        if (updatedDueAmount) {
            try {
                const feeDeatils = {
                    ...updatedDueAmount,
                    date: Uitility.convertDateToString(new Date()),
                    isDueAmountPaid: updatedDueAmount.due ? false : true,
                    paymentId: 'PAY_TRAC' + Math.floor(100000 + Math.random() * 900000)
                }
                const oldFeeDetails: any = feeList.find((fs: any) => fs._id === updatedDueAmount._id);
                delete feeDeatils._id;
                const createResp: any = await FeeService.saveFee(feeDeatils);
                if (createResp.success) {
                    const resp: any = await FeeService.updateFee({ ...oldFeeDetails, isDueAmountPaid: true, due: 0 });
                    if (resp.success) {
                        getFeeStructureDetails(student[0]?.classStandard);
                        getFee(submitFeeForm.studentId.value, submitFeeForm.feeType.value);
                    }
                }
            } catch (err) {
                console.log(err);
            }
        }
    }

    const columns = [
        { key: 'month', name: 'Month' },
        { key: 'due', name: 'Previous Balance', formatter: (row: any) => row.due },
        { key: 'paid', name: 'Paid' },
        { key: 'total', name: 'Total' },
        { key: 'sessionYear', name: 'Session' },
        { key: 'date', name: 'Paid Date' },
        // {
        //     key: 'actions', name: 'Due Amount Paid', formatter: (row: any) => {
        //         return (
        //             <>
        //                 {
        //                     !row.isDueAmountPaid ?
        //                         <div className="flex items-center gap-2">
        //                             <InputPage
        //                                 type="text"
        //                                 name="dueUpdated"
        //                                 className="h-8 w-32"
        //                                 onChange={(value: any) => onDueAmounChanged(value, row)}
        //                             />
        //                             <FontAwesomeIcon icon={faCheckCircle} title="Update" onClick={() => updateDueAmount()} />
        //                         </div> : <span>Yes</span>
        //                 }
        //             </>
        //         )
        //     }
        // }
    ];

    useEffect(() => {
        if (feeList.length > 0) {
            setFeeFrequency(feeList[0].feeFrequency ? feeList[0].feeFrequency : 'mf');
        }
    }, [feeList])

    useEffect(() => {
        if (feeFrequency === 'yf') {
            setValid(submitFeeForm.paid.valid)
        } else {
            setValid(feeFrequency !== '' && submitFeeForm.month.valid && submitFeeForm.paid.valid)
        }
    }, [feeFrequency, submitFeeForm.month.value, submitFeeForm.paid.value])

    return (
        <section className="mx-auto w-full max-w-5xl">
            <div className="mb-6">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Student Fee</h2>
                <p className="mt-1 text-sm text-slate-500">Search a student, pick a fee frequency and collect the payment.</p>
            </div>
            <form className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="grid grid-cols-12 gap-x-5 gap-y-5">
                    <div className="col-span-12 sm:col-span-5 md:col-span-5">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">{submitFeeForm.studentId.label}</label>
                        <InputPage
                            name={submitFeeForm.studentId.name}
                            touched={submitFeeForm.studentId.touched}
                            valid={submitFeeForm.studentId.valid}
                            onChange={(event: any) => handleInputChange(event, submitFeeForm.studentId.name)}
                            label={submitFeeForm.studentId.label}
                            type={submitFeeForm.studentId.type}
                            placeholder={submitFeeForm.studentId.placeholder}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-5 md:col-span-5">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">{submitFeeForm.feeType.label}</label>
                        <MSSelect
                            name={submitFeeForm.feeType.name}
                            touched={submitFeeForm.feeType.touched}
                            valid={submitFeeForm.feeType.valid}
                            onChange={(event: any) => handleInputChange(event, submitFeeForm.feeType.name)}
                            label={submitFeeForm.feeType.label}
                            type={submitFeeForm.feeType.type}
                            options={submitFeeForm.feeType.options}
                            placeholder={submitFeeForm.feeType.placeholder}
                        />
                    </div>
                    <div className="col-span-12 flex items-end sm:col-span-2 md:col-span-2">
                        <ButtonPage className="btn-primary" text="Search" onClick={search} />
                    </div>
                </div>
                {
                    student?.length > 0 &&
                    <div className="mt-6 border-t border-slate-100 pt-6">
                        <div className="grid grid-cols-12 gap-4">
                            <div className="col-span-12 sm:col-span-6 md:col-span-3">
                                <div
                                    onClick={() => getMonthlyFee() ? setFeeFrequency('mf') : console.log('MF not available')}
                                    className={
                                        feeFrequency === 'mf'
                                            ? 'flex items-center justify-between gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4'
                                            : 'flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4'
                                    }
                                >
                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Monthly fee</p>
                                        <p className="mt-1 font-semibold text-slate-900">&#8377; {getMonthlyFee()}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-span-12 sm:col-span-6 md:col-span-3">
                                <div
                                    onClick={() => getQuarterlyFee() ? setFeeFrequency('qf') : console.log('QF not available')}
                                    className={
                                        feeFrequency === 'qf'
                                            ? 'flex items-center justify-between gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4'
                                            : 'flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4'
                                    }
                                >
                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Quarterly fee</p>
                                        <p className="mt-1 font-semibold text-slate-900">{getQuarterlyFee() ? <>&#8377; {getQuarterlyFee()}</> : 'NA'}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-span-12 sm:col-span-6 md:col-span-3">
                                <div
                                    onClick={() => setFeeFrequency('yf')}
                                    className={
                                        feeFrequency === 'yf'
                                            ? 'flex items-center justify-between gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4'
                                            : 'flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4'
                                    }
                                >
                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Yearly fee</p>
                                        <p className="mt-1 font-semibold text-slate-900">&#8377; {getYearlyFee()}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-span-12 sm:col-span-6 md:col-span-3">
                                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Total fee dues</p>
                                        <p className="mt-1 font-semibold text-slate-900">&#8377; {totalAmountDues()}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 grid grid-cols-12 gap-x-5 gap-y-5">
                            <div className="col-span-12 sm:col-span-6 md:col-span-4">
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">First Name</label>
                                <InputPage
                                    name="firstName"
                                    onChange={(event: any) => handleInputChange(event, submitFeeForm.studentId.name)}
                                    disabled={true}
                                    value={student[0].firstName}
                                />
                            </div>
                            <div className="col-span-12 sm:col-span-6 md:col-span-4">
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">Last Name</label>
                                <InputPage
                                    name="surName"
                                    onChange={(event: any) => handleInputChange(event, submitFeeForm.studentId.name)}
                                    disabled={true}
                                    value={student[0].surName}
                                />
                            </div>
                            <div className="col-span-12 sm:col-span-6 md:col-span-4">
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">Mobile No</label>
                                <InputPage
                                    name="mobile"
                                    onChange={(event: any) => handleInputChange(event, submitFeeForm.studentId.name)}
                                    disabled={true}
                                    value={student[0].mobile}
                                />
                            </div>
                        </div>
                        <div className="mt-5 grid grid-cols-12 gap-x-5 gap-y-5">
                            <div className="col-span-12 sm:col-span-6 md:col-span-4">
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">Class</label>
                                <InputPage
                                    name="classStandard"
                                    onChange={(event: any) => handleInputChange(event, submitFeeForm.studentId.name)}
                                    disabled={true}
                                    value={Uitility.getClassNameById(student[0].classStandard)}
                                />
                            </div>
                            <div className="col-span-6 md:col-span-2">
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">Section</label>
                                <InputPage
                                    name="section"
                                    onChange={(event: any) => handleInputChange(event, submitFeeForm.studentId.name)}
                                    disabled={true}
                                    value={student[0].section}
                                />
                            </div>
                            <div className="col-span-6 md:col-span-2">
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">Roll No</label>
                                <InputPage
                                    name="rollNo"
                                    onChange={(event: any) => handleInputChange(event, submitFeeForm.studentId.name)}
                                    disabled={true}
                                    value={student[0].rollNo}
                                />
                            </div>
                            <div className="col-span-12 md:col-span-4">
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">Fee Frequency Opted</label>
                                <InputPage
                                    name="feeFrequency"
                                    disabled={true}
                                    value={
                                        feeFrequency === 'yf' ? 'Yearly' :
                                            feeFrequency === 'qf' ? 'Quarterly' : 'Monthly'
                                    }
                                />
                            </div>
                        </div>
                        <div className="mt-5 grid grid-cols-12 gap-x-5 gap-y-5">
                            <div className="col-span-12 sm:col-span-4 md:col-span-4">
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">Amount Paid</label>
                                <InputPage
                                    name={submitFeeForm.paid.name}
                                    touched={submitFeeForm.paid.touched}
                                    valid={submitFeeForm.paid.valid}
                                    onChange={(event: any) => handleInputChange(event, submitFeeForm.paid.name)}
                                    label={submitFeeForm.paid.label}
                                    type={submitFeeForm.paid.type}
                                    placeholder={submitFeeForm.paid.label}
                                />
                            </div>
                            <div className="col-span-12 sm:col-span-4 md:col-span-4">
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">Balance Amount</label>
                                <InputPage
                                    name={submitFeeForm.balance.name}
                                    touched={submitFeeForm.balance.touched}
                                    valid={submitFeeForm.balance.valid}
                                    onChange={(event: any) => handleInputChange(event, submitFeeForm.balance.name)}
                                    label={submitFeeForm.balance.label}
                                    type={submitFeeForm.balance.type}
                                    value={submitFeeForm.balance.value}
                                    disabled={true}
                                    placeholder={submitFeeForm.balance.placeholder}
                                />
                            </div>
                            <div className="col-span-12 sm:col-span-4 md:col-span-4">
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">Month</label>
                                <MSSelect
                                    name={submitFeeForm.month.name}
                                    label={feeFrequency === 'qf' ? 'Quarter' : submitFeeForm.month.label}
                                    options={Uitility.getMonthList(feeFrequency === 'qf')}
                                    value={submitFeeForm.month.value}
                                    onChange={(value: any) => onDDChanged(value)}
                                    disabled={feeFrequency === 'yf'}
                                />
                            </div>
                        </div>
                        {
                            feeList.length > 0 &&
                            <div className="mt-8">
                                <h3 className="mb-4 text-center text-lg font-semibold tracking-tight text-slate-900">
                                    Fee Paid for session {Uitility.getSessionYear(new Date())}
                                </h3>
                                <MSDataGrid rows={feeList} cols={columns} emptyMessage="No fee records found." />
                            </div>
                        }
                    </div>
                }

                {
                    student.length > 0 &&
                    <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-6">
                        <ButtonPage className="btn-primary" text="Pay Now" onClick={save} disabled={!valid || !totalAmountDues()} />
                        {
                            feeList.length > 0 && <ButtonPage className="btn-secondary" text="Download" onClick={() => download()} />
                        }
                    </div>
                }
            </form>
        </section>
    )
}
export default AddStudentFee;
