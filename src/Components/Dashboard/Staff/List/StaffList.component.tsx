import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faTrash } from '@fortawesome/free-solid-svg-icons';
import RMDataGrid from '../../../Shared/Data-Grid/Data-Grid.component';
import MSButton from '../../../Shared/Form-Elements/Button';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MSModal from '../../../Shared/MS-Modal/MS-Modal.component';
import { getStaff, removeStaff } from '../../../../Services/staff/staff.service';
import { onGetStaffAPICompleted } from '../../../../store/actions/staff/staff.action';

const StaffList = (props: any) => {
    const [openDeletePopup, setOpenDeletePopup] = useState(false);
    const authState = useSelector((state: any) => state.auth);
    const [staffId, setStaffId] = useState('');
    const staffState = useSelector( (state: any ) => state.staff);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const getInitials = (row: any) => `${row.name || ''}`.trim().split(' ').filter(Boolean)
        .map((part: string) => part[0]).slice(0, 2).join('').toUpperCase() || 'SF';

    const cols = [
        {
            key: 'staffId',
            name: 'Staff Id'
        },
        {
            key: 'name',
            name: 'Name',
            formatter: (row: any) => (
                <span className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-brand-500 text-xs font-bold text-white">{getInitials(row)}</span>
                    <span className="font-medium text-slate-800">{row.name ?? '—'}</span>
                </span>
            )
        },
        {
            key: 'mobile',
            name: 'Mobile'
        },
        {
            key: 'email',
            name: 'Email Id'
        },
        {
            key: 'actions', name: 'Actions', formatter: (row: any) => {
                return (
                    <span className="inline-flex items-center gap-4">
                        <FontAwesomeIcon icon={faEye} className="cursor-pointer text-base text-slate-500 transition hover:text-brand-600" title="View" onClick={() => viewStaff(row)} />
                        <FontAwesomeIcon icon={faTrash} className="cursor-pointer text-base text-rose-600 transition hover:text-rose-700" title="Delete" onClick={() => deleteStaff(row)} />
                    </span>
                )
            }
        }
    ]

    const viewStaff = (data: any) => {
        navigate('/dashboard/editstaff', {state: { ...data, editMode: true}})
    }

    const deleteStaff = (data: any) => {
        setOpenDeletePopup(true);
        setStaffId(data.staffId)
    }

    const deleteStaffConfirmation = async () => {
        const resp: any = await removeStaff(staffId);
        if(resp.success) {
            setOpenDeletePopup(false);
            const staffResp: any = await getStaff(`orgId=${authState.user?.orgId}`);
            if(staffResp.success) {
                dispatch(onGetStaffAPICompleted(staffResp.data))
            }
        }
    }

    return (
        <div className="mx-auto w-full max-w-7xl space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">Staff</h2>
                    <p className="mt-1 text-sm text-slate-500">Administrative staff registered under your organisation, with quick view and delete actions.</p>
                </div>
                <MSButton text="Add Staff" onClick={() => navigate('/dashboard/staff')} />
            </div>
            <RMDataGrid rows={staffState?.staffs} cols={cols} emptyMessage="No staff registered yet." />
            {
                openDeletePopup &&
                <MSModal confirmation="Are you sure to delete this record ?"
                    cancel={() => setOpenDeletePopup(false)} ok={() => deleteStaffConfirmation()}
                />
            }
        </div>
    )
}

export default StaffList;
