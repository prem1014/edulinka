import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faTrash } from '@fortawesome/free-solid-svg-icons';
import RMDataGrid from '../../Shared/Data-Grid/Data-Grid.component';
import MSButton from '../../Shared/Form-Elements/Button';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { deleteExpense, getExpense } from '../../../Services/expense/expense.service';
import MSModal from '../../Shared/MS-Modal/MS-Modal.component';
import { getExpenseAPICompleted } from '../../../store/actions/expense/expense.actions';
import AppEnum from '../../../app-enums/constant.enum';
import { Coins } from 'lucide-react';

const ExpenseList = () => {
    const [openDeletePopup, setOpenDeletePopup] = useState(false);
    const authState = useSelector((state: any) => state.auth);
    const [expenseId, setExpenseId] = useState('');
    const expenseState = useSelector((state: any) => state.expense);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const canManageExpenses = (authState.user?.role === AppEnum.ROLE_ADMIN) || (authState.user?.role === AppEnum.ROLE_STAFF);

    const cols = [
        {
            key: 'expenseDescription',
            name: 'Description'
        },
        {
            key: 'amount',
            name: 'Amount',
            formatter: (row: any) => (
                <span className="font-semibold text-slate-900">&#8377; {row.amount}</span>
            )
        },
        {
            key: 'date',
            name: 'Date'
        },
        {
            key: 'actions', name: 'Actions', formatter: (row: any) => {
                return (
                    <span className="inline-flex items-center gap-4">
                        <FontAwesomeIcon icon={faEye} className="cursor-pointer text-base text-slate-500 transition hover:text-brand-600" title="View" onClick={() => viewStudent(row)} />
                        {canManageExpenses &&
                            <FontAwesomeIcon icon={faTrash} className="cursor-pointer text-base text-rose-600 transition hover:text-rose-700" title="Delete" onClick={() => removeStudent(row)} />
                        }
                    </span>
                )
            }
        }
    ]

    const viewStudent = (data: any) => {
        navigate('/dashboard/edit-expense', { state: { ...data, editMode: true } })
    }

    const removeStudent = (data: any) => {
        setOpenDeletePopup(true);
        setExpenseId(data.expenseId)
    }

    const deleteExpenseConfirmation = async () => {
        const resp: any = await deleteExpense(expenseId);
        if (resp.success) {
            setOpenDeletePopup(false);
            const expenseResp: any = await getExpense(`orgId=${authState.user?.orgId}`);
            if (expenseResp.success) {
                dispatch(getExpenseAPICompleted(expenseResp.expense))
            }
        }
    }

    const expenses = expenseState?.expense || [];
    const totalAmount = expenses.reduce((sum: number, exp: any) => sum + Number(exp.amount || 0), 0);

    return (
        <div className="mx-auto w-full max-w-7xl space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-rose-50 text-rose-600">
                        <Coins className="h-5 w-5" />
                    </span>
                    <div>
                        <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">Expenses</h2>
                        <p className="mt-1 text-sm text-slate-500">Every recorded expense for your organisation.</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Total recorded</p>
                        <p className="font-semibold text-slate-900">&#8377; {totalAmount}</p>
                    </div>
                    {canManageExpenses && <MSButton text="Add Expense" onClick={() => navigate('/dashboard/expense')} />}
                </div>
            </div>
            <RMDataGrid rows={expenses} cols={cols} emptyMessage="No expenses recorded yet." />
            {
                openDeletePopup &&
                <MSModal confirmation="Are you sure to delete this record ?"
                    cancel={() => setOpenDeletePopup(false)} ok={() => deleteExpenseConfirmation()}
                />
            }
        </div>
    )
}

export default ExpenseList;
